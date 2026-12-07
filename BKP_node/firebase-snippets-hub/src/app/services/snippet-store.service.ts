import { Injectable, computed, inject, signal } from '@angular/core';
import {
  Firestore,
  Timestamp,
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  increment,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from '@angular/fire/firestore';
import {
  CategorySummary,
  LEGACY_CATEGORIES,
  SavedLink,
  SavedLinkInput,
  Snippet,
  SnippetInput,
} from '../models/snippet.model';

function toDateSafe(value: unknown): Date {
  if (value instanceof Timestamp) {
    return value.toDate();
  }
  if (value && typeof (value as { toDate?: () => Date }).toDate === 'function') {
    return (value as { toDate: () => Date }).toDate();
  }
  if (value instanceof Date) return value;
  if (typeof value === 'string' || typeof value === 'number') {
    const parsed = new Date(value);
    if (!Number.isNaN(parsed.getTime())) return parsed;
  }
  return new Date();
}

@Injectable({ providedIn: 'root' })
export class SnippetStoreService {
  private readonly firestore = inject(Firestore);

  // In-memory cache: categoryId -> Snippet[] (zero extra Firestore reads)
  private readonly cache = signal<ReadonlyMap<string, Snippet[]>>(new Map());
  private readonly linksLoaded = signal<boolean>(false);

  readonly categories = signal<CategorySummary[]>(
    LEGACY_CATEGORIES.map((c) => ({
      id: c.id,
      name: c.id,
      label: c.label,
      count: 0,
      updatedAt: null,
      languageHint: c.languageHint,
    }))
  );

  readonly selectedCategoryId = signal<string>('javascript');
  readonly categoriesLoading = signal<boolean>(false);
  readonly snippetsLoading = signal<boolean>(false);
  readonly linksLoading = signal<boolean>(false);
  readonly errorMessage = signal<string | null>(null);
  readonly links = signal<SavedLink[]>([]);

  readonly activeCategory = computed<CategorySummary>(() => {
    const id = this.selectedCategoryId();
    return (
      this.categories().find((c) => c.id === id) ?? {
        id,
        name: id,
        label: id.toUpperCase(),
        count: 0,
        updatedAt: null,
        languageHint: 'plaintext',
      }
    );
  });

  readonly activeSnippets = computed<Snippet[]>(() => {
    const id = this.selectedCategoryId();
    return this.cache().get(id) ?? [];
  });

  readonly isActiveCategoryCached = computed<boolean>(() => {
    return this.cache().has(this.selectedCategoryId());
  });

  readonly totalSnippetsCount = computed<number>(() =>
    this.categories().reduce((sum, c) => sum + c.count, 0)
  );

  readonly cachedCategoriesCount = computed<number>(() => this.cache().size);

  async loadCategories(force = false): Promise<void> {
    if (this.categoriesLoading() && !force) return;
    this.categoriesLoading.set(true);
    this.errorMessage.set(null);

    try {
      const snap = await getDocs(collection(this.firestore, 'categories'));
      const remoteMap = new Map<string, { count: number; updatedAt: Date | null }>();
      for (const docSnap of snap.docs) {
        const data = docSnap.data();
        const rawCount = Number(data['count'] ?? 0);
        remoteMap.set(docSnap.id, {
          count: Number.isFinite(rawCount) ? rawCount : 0,
          updatedAt: data['updatedAt'] ? toDateSafe(data['updatedAt']) : null,
        });
      }

      const merged: CategorySummary[] = LEGACY_CATEGORIES.map((meta) => {
        const remote = remoteMap.get(meta.id);
        return {
          id: meta.id,
          name: meta.id,
          label: meta.label,
          count: remote?.count ?? 0,
          updatedAt: remote?.updatedAt ?? null,
          languageHint: meta.languageHint,
        };
      });

      // Include any extra custom categories created in Firestore beyond the 15 legacy ones
      for (const [id, remote] of remoteMap.entries()) {
        if (!LEGACY_CATEGORIES.some((c) => c.id === id)) {
          merged.push({
            id,
            name: id,
            label: id.toUpperCase(),
            count: remote.count,
            updatedAt: remote.updatedAt,
            languageHint: 'plaintext',
          });
        }
      }

      this.categories.set(merged);
    } catch (err) {
      this.errorMessage.set(this.formatError('Failed to load categories', err));
    } finally {
      this.categoriesLoading.set(false);
    }
  }

  async selectCategory(categoryId: string, forceRefresh = false): Promise<void> {
    this.selectedCategoryId.set(categoryId);
    this.errorMessage.set(null);

    if (!forceRefresh && this.cache().has(categoryId)) {
      return; // Zero Firestore reads!
    }

    this.snippetsLoading.set(true);
    try {
      const q = query(
        collection(this.firestore, 'snippets'),
        where('category', '==', categoryId)
      );
      const snap = await getDocs(q);
      const list: Snippet[] = snap.docs.map((docSnap) => {
        const data = docSnap.data();
        const rawKeywords = Array.isArray(data['keywords'])
          ? data['keywords'].map((k) => String(k))
          : [];
        return {
          id: docSnap.id,
          category: String(data['category'] ?? categoryId),
          legacyId: Number(data['legacyId'] ?? 0),
          title: String(data['title'] ?? ''),
          description: String(data['description'] ?? ''),
          link: String(data['link'] ?? ''),
          keywords: rawKeywords,
          createdAt: toDateSafe(data['createdAt']),
        };
      });

      list.sort((a, b) => a.legacyId - b.legacyId || b.createdAt.getTime() - a.createdAt.getTime());

      const nextCache = new Map(this.cache());
      nextCache.set(categoryId, list);
      this.cache.set(nextCache);

      // Sync category count locally if Firestore categories summary hadn't loaded yet
      if (this.categories().find((c) => c.id === categoryId)?.count === 0 && list.length > 0) {
        this.patchCategoryCount(categoryId, list.length, true);
      }
    } catch (err) {
      this.errorMessage.set(
        this.formatError(`Failed to load "${categoryId}" snippets`, err)
      );
    } finally {
      this.snippetsLoading.set(false);
    }
  }

  async createSnippet(input: SnippetInput): Promise<Snippet> {
    const category = input.category.trim().toLowerCase();
    const docRef = doc(collection(this.firestore, 'snippets'));
    const now = Timestamp.now();

    const existingList = this.cache().get(category);
    const maxLegacyId = existingList
      ? existingList.reduce((max, item) => Math.max(max, item.legacyId), 0)
      : 0;
    const legacyId = maxLegacyId + 1;

    const payload = {
      category,
      legacyId,
      title: input.title.trim(),
      description: input.description,
      link: input.link.trim(),
      keywords: input.keywords,
      createdAt: now,
    };

    await runTransaction(this.firestore, async (tx) => {
      tx.set(docRef, payload);
      const catRef = doc(this.firestore, 'categories', category);
      tx.set(
        catRef,
        {
          name: category,
          count: increment(1),
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
    });

    const created: Snippet = {
      id: docRef.id,
      category,
      legacyId,
      title: payload.title,
      description: payload.description,
      link: payload.link,
      keywords: payload.keywords,
      createdAt: now.toDate(),
    };

    if (this.cache().has(category)) {
      const nextCache = new Map(this.cache());
      const updated = [created, ...(nextCache.get(category) ?? [])];
      nextCache.set(category, updated);
      this.cache.set(nextCache);
    }
    this.patchCategoryCount(category, 1, false);
    return created;
  }

  async updateSnippet(snippet: Snippet, input: SnippetInput): Promise<Snippet> {
    const prevCategory = snippet.category;
    const nextCategory = input.category.trim().toLowerCase();
    const snippetRef = doc(this.firestore, 'snippets', snippet.id);

    const updates = {
      category: nextCategory,
      title: input.title.trim(),
      description: input.description,
      link: input.link.trim(),
      keywords: input.keywords,
    };

    if (prevCategory === nextCategory) {
      await updateDoc(snippetRef, updates);
    } else {
      await runTransaction(this.firestore, async (tx) => {
        tx.update(snippetRef, updates);
        tx.set(
          doc(this.firestore, 'categories', prevCategory),
          { name: prevCategory, count: increment(-1), updatedAt: serverTimestamp() },
          { merge: true }
        );
        tx.set(
          doc(this.firestore, 'categories', nextCategory),
          { name: nextCategory, count: increment(1), updatedAt: serverTimestamp() },
          { merge: true }
        );
      });
    }

    const updatedSnippet: Snippet = {
      ...snippet,
      ...updates,
    };

    const nextCache = new Map(this.cache());
    if (prevCategory === nextCategory) {
      const existing = nextCache.get(prevCategory);
      if (existing) {
        nextCache.set(
          prevCategory,
          existing.map((s) => (s.id === snippet.id ? updatedSnippet : s))
        );
      }
    } else {
      const oldList = nextCache.get(prevCategory);
      if (oldList) {
        nextCache.set(
          prevCategory,
          oldList.filter((s) => s.id !== snippet.id)
        );
      }
      const newList = nextCache.get(nextCategory);
      if (newList) {
        nextCache.set(nextCategory, [updatedSnippet, ...newList]);
      }
      this.patchCategoryCount(prevCategory, -1, false);
      this.patchCategoryCount(nextCategory, 1, false);
    }
    this.cache.set(nextCache);
    return updatedSnippet;
  }

  async deleteSnippet(snippet: Snippet): Promise<void> {
    const snippetRef = doc(this.firestore, 'snippets', snippet.id);
    const catRef = doc(this.firestore, 'categories', snippet.category);

    await runTransaction(this.firestore, async (tx) => {
      tx.delete(snippetRef);
      tx.set(
        catRef,
        {
          name: snippet.category,
          count: increment(-1),
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
    });

    if (this.cache().has(snippet.category)) {
      const nextCache = new Map(this.cache());
      const remaining = (nextCache.get(snippet.category) ?? []).filter(
        (s) => s.id !== snippet.id
      );
      nextCache.set(snippet.category, remaining);
      this.cache.set(nextCache);
    }
    this.patchCategoryCount(snippet.category, -1, false);
  }

  async loadLinks(force = false): Promise<void> {
    if (this.linksLoaded() && !force) return;
    this.linksLoading.set(true);
    try {
      const q = query(
        collection(this.firestore, 'links'),
        orderBy('createdAt', 'desc')
      );
      const snap = await getDocs(q);
      const items: SavedLink[] = snap.docs.map((docSnap) => {
        const d = docSnap.data();
        return {
          id: docSnap.id,
          title: String(d['title'] ?? ''),
          url: String(d['url'] ?? ''),
          description: String(d['description'] ?? ''),
          category: String(d['category'] ?? 'general'),
          createdAt: toDateSafe(d['createdAt']),
        };
      });
      this.links.set(items);
      this.linksLoaded.set(true);
    } catch (err) {
      this.errorMessage.set(this.formatError('Failed to load links', err));
    } finally {
      this.linksLoading.set(false);
    }
  }

  async createLink(input: SavedLinkInput): Promise<SavedLink> {
    const now = Timestamp.now();
    const payload = {
      title: input.title.trim(),
      url: input.url.trim(),
      description: input.description.trim(),
      category: input.category.trim().toLowerCase() || 'general',
      createdAt: now,
    };
    const docRef = await addDoc(collection(this.firestore, 'links'), payload);
    const created: SavedLink = {
      id: docRef.id,
      ...payload,
      createdAt: now.toDate(),
    };
    this.links.update((list) => [created, ...list]);
    return created;
  }

  async deleteLink(linkId: string): Promise<void> {
    await deleteDoc(doc(this.firestore, 'links', linkId));
    this.links.update((list) => list.filter((l) => l.id !== linkId));
  }

  async saveCategoryMeta(categoryId: string, count: number): Promise<void> {
    await setDoc(
      doc(this.firestore, 'categories', categoryId),
      { name: categoryId, count, updatedAt: serverTimestamp() },
      { merge: true }
    );
    this.patchCategoryCount(categoryId, count, true);
  }

  private patchCategoryCount(categoryId: string, value: number, absolute: boolean): void {
    this.categories.update((list) =>
      list.map((cat) => {
        if (cat.id !== categoryId) return cat;
        const nextCount = absolute ? value : Math.max(0, cat.count + value);
        return { ...cat, count: nextCount, updatedAt: new Date() };
      })
    );
  }

  private formatError(prefix: string, err: unknown): string {
    const message = err instanceof Error ? err.message : String(err);
    return `${prefix}: ${message}`;
  }
}
