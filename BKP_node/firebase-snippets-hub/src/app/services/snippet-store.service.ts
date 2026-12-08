import { Injectable, computed, inject, signal } from '@angular/core';
import {
  DocumentData,
  Firestore,
  QueryDocumentSnapshot,
  Timestamp,
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  getDocsFromCache,
  getDocsFromServer,
  increment,
  limit,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  startAfter,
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

const CATEGORIES_CACHE_KEY = 'fsh_categories_cache_v1';
const INITIAL_BATCH_SIZE = 50;
const CHUNK_BATCH_SIZE = 500;

export type CacheSource = 'memory' | 'indexeddb' | 'server';

interface CategoryCacheEntry {
  items: Snippet[];
  lastDoc: QueryDocumentSnapshot<DocumentData> | null;
  fullyLoaded: boolean;
  loadingMore: boolean;
  source: CacheSource;
}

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

function mapDocToSnippet(
  docSnap: QueryDocumentSnapshot<DocumentData>,
  fallbackCategory: string
): Snippet {
  const data = docSnap.data();
  const rawKeywords = Array.isArray(data['keywords'])
    ? data['keywords'].map((k) => String(k))
    : [];
  return {
    id: docSnap.id,
    category: String(data['category'] ?? fallbackCategory),
    legacyId: Number(data['legacyId'] ?? 0),
    title: String(data['title'] ?? ''),
    description: String(data['description'] ?? ''),
    link: String(data['link'] ?? ''),
    keywords: rawKeywords,
    createdAt: toDateSafe(data['createdAt']),
  };
}

@Injectable({ providedIn: 'root' })
export class SnippetStoreService {
  private readonly firestore = inject(Firestore);

  private readonly cache = signal<ReadonlyMap<string, CategoryCacheEntry>>(new Map());
  private readonly categoriesLoadedOnce = signal<boolean>(false);
  private readonly linksLoaded = signal<boolean>(false);
  private streamingPaused = false;
  private activeToken = 0;

  readonly categories = signal<CategorySummary[]>(this.readInitialCategories());
  readonly selectedCategoryId = signal<string>('cpp');
  readonly categoriesLoading = signal<boolean>(false);
  readonly snippetsLoading = signal<boolean>(false);
  readonly linksLoading = signal<boolean>(false);
  readonly errorMessage = signal<string | null>(null);
  readonly links = signal<SavedLink[]>([]);
  readonly lastLoadDurationMs = signal<number | null>(null);
  readonly streamingStoppedByUser = signal<boolean>(false);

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

  private readonly activeEntry = computed<CategoryCacheEntry | undefined>(() => {
    return this.cache().get(this.selectedCategoryId());
  });

  readonly activeSnippets = computed<Snippet[]>(() => {
    return this.activeEntry()?.items ?? [];
  });

  readonly isActiveCategoryCached = computed<boolean>(() => {
    return this.cache().has(this.selectedCategoryId());
  });

  readonly isActiveCategoryFullyLoaded = computed<boolean>(() => {
    return this.activeEntry()?.fullyLoaded ?? false;
  });

  readonly isStreamingMore = computed<boolean>(() => {
    return this.activeEntry()?.loadingMore ?? false;
  });

  readonly activeCacheSource = computed<CacheSource | null>(() => {
    return this.activeEntry()?.source ?? null;
  });

  readonly totalSnippetsCount = computed<number>(() =>
    this.categories().reduce((sum, c) => sum + c.count, 0)
  );

  readonly cachedCategoriesCount = computed<number>(() => this.cache().size);

  readonly populatedCategories = computed<CategorySummary[]>(() =>
    this.categories().filter((c) => c.count > 0)
  );

  async loadCategories(force = false): Promise<void> {
    if ((this.categoriesLoadedOnce() || this.categoriesLoading()) && !force) return;
    this.categoriesLoading.set(true);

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
      this.categoriesLoadedOnce.set(true);
      this.persistCategories(merged);
    } catch (err) {
      this.errorMessage.set(this.formatError('Failed to load categories', err));
    } finally {
      this.categoriesLoading.set(false);
    }
  }

  /**
   * Pick the first populated category when landing on `/` without an explicit route param.
   */
  pickBestDefaultCategory(): string {
    const current = this.categories().find((c) => c.id === this.selectedCategoryId());
    if (current && current.count > 0) return current.id;
    const firstPopulated = this.categories().find((c) => c.count > 0);
    return firstPopulated?.id ?? this.selectedCategoryId();
  }

  async selectCategory(categoryId: string, forceRefresh = false): Promise<void> {
    const token = ++this.activeToken;
    this.selectedCategoryId.set(categoryId);
    this.errorMessage.set(null);
    this.streamingPaused = false;
    this.streamingStoppedByUser.set(false);

    const startedAt = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const existing = this.cache().get(categoryId);

    // 1) In-memory cache hit (0ms, 0 reads)
    if (!forceRefresh && existing && existing.items.length > 0) {
      this.patchEntry(categoryId, { ...existing, source: 'memory', loadingMore: false });
      this.lastLoadDurationMs.set(0);
      if (!existing.fullyLoaded && existing.lastDoc) {
        void this.streamRemainingChunks(categoryId, token);
      }
      return;
    }

    const snippetsCol = collection(this.firestore, 'snippets');

    // 2) IndexedDB persistent cache check (0ms network wait, 0 Firestore server reads)
    if (!forceRefresh) {
      try {
        const cacheQuery = query(
          snippetsCol,
          where('category', '==', categoryId),
          orderBy('legacyId', 'asc')
        );
        const cacheSnap = await getDocsFromCache(cacheQuery);
        if (token !== this.activeToken) return;

        if (!cacheSnap.empty) {
          const cachedItems = cacheSnap.docs.map((d) => mapDocToSnippet(d, categoryId));
          const expectedCount =
            this.categories().find((c) => c.id === categoryId)?.count ?? 0;
          const fullyLoaded =
            expectedCount > 0 && cachedItems.length >= expectedCount;
          const lastDoc = cacheSnap.docs[cacheSnap.docs.length - 1] ?? null;

          this.patchEntry(categoryId, {
            items: cachedItems,
            lastDoc,
            fullyLoaded,
            loadingMore: false,
            source: 'indexeddb',
          });
          this.lastLoadDurationMs.set(
            Math.round(
              (typeof performance !== 'undefined' ? performance.now() : Date.now()) -
                startedAt
            )
          );

          if (!fullyLoaded && lastDoc) {
            void this.streamRemainingChunks(categoryId, token);
          }
          return;
        }
      } catch {
        // IndexedDB cache miss or unavailable — proceed to fast initial server query
      }
    }

    // 3) Fast Initial Server Query (limit 50 -> <300ms first paint)
    this.snippetsLoading.set(true);
    try {
      const initialQuery = query(
        snippetsCol,
        where('category', '==', categoryId),
        orderBy('legacyId', 'asc'),
        limit(INITIAL_BATCH_SIZE)
      );

      let snap;
      try {
        snap = await getDocsFromServer(initialQuery);
      } catch {
        snap = await getDocs(initialQuery);
      }
      if (token !== this.activeToken) return;

      const items = snap.docs.map((d) => mapDocToSnippet(d, categoryId));
      const lastDoc = snap.docs[snap.docs.length - 1] ?? null;
      const fullyLoaded = snap.docs.length < INITIAL_BATCH_SIZE;

      this.patchEntry(categoryId, {
        items,
        lastDoc,
        fullyLoaded,
        loadingMore: false,
        source: 'server',
      });

      this.lastLoadDurationMs.set(
        Math.round(
          (typeof performance !== 'undefined' ? performance.now() : Date.now()) -
            startedAt
        )
      );

      if (
        this.categories().find((c) => c.id === categoryId)?.count === 0 &&
        items.length > 0 &&
        fullyLoaded
      ) {
        this.patchCategoryCount(categoryId, items.length, true);
      }

      if (!fullyLoaded && lastDoc) {
        void this.streamRemainingChunks(categoryId, token);
      }
    } catch (err) {
      if (token === this.activeToken) {
        this.errorMessage.set(
          this.formatError(`Failed to load "${categoryId}" snippets`, err)
        );
      }
    } finally {
      if (token === this.activeToken) {
        this.snippetsLoading.set(false);
      }
    }
  }

  pauseBackgroundStreaming(): void {
    this.streamingPaused = true;
    this.streamingStoppedByUser.set(true);
    const id = this.selectedCategoryId();
    const entry = this.cache().get(id);
    if (entry?.loadingMore) {
      this.patchEntry(id, { ...entry, loadingMore: false });
    }
  }

  resumeBackgroundStreaming(): void {
    this.streamingPaused = false;
    this.streamingStoppedByUser.set(false);
    const id = this.selectedCategoryId();
    const entry = this.cache().get(id);
    if (entry && !entry.fullyLoaded && !entry.loadingMore && entry.lastDoc) {
      void this.streamRemainingChunks(id, this.activeToken);
    }
  }

  private async streamRemainingChunks(categoryId: string, token: number): Promise<void> {
    const snippetsCol = collection(this.firestore, 'snippets');

    while (token === this.activeToken && !this.streamingPaused) {
      const current = this.cache().get(categoryId);
      if (!current || current.fullyLoaded || !current.lastDoc) break;

      this.patchEntry(categoryId, { ...current, loadingMore: true });

      try {
        const nextQuery = query(
          snippetsCol,
          where('category', '==', categoryId),
          orderBy('legacyId', 'asc'),
          startAfter(current.lastDoc),
          limit(CHUNK_BATCH_SIZE)
        );
        const snap = await getDocs(nextQuery);
        if (token !== this.activeToken || this.streamingPaused) {
          const latest = this.cache().get(categoryId);
          if (latest) {
            this.patchEntry(categoryId, { ...latest, loadingMore: false });
          }
          break;
        }

        const incoming = snap.docs.map((d) => mapDocToSnippet(d, categoryId));
        const latest = this.cache().get(categoryId);
        if (!latest) break;

        // Deduplicate by doc ID in case a new snippet was added mid-stream
        const seen = new Set(latest.items.map((s) => s.id));
        const merged = [...latest.items];
        for (const item of incoming) {
          if (!seen.has(item.id)) {
            seen.add(item.id);
            merged.push(item);
          }
        }

        const lastDoc = snap.docs[snap.docs.length - 1] ?? latest.lastDoc;
        const fullyLoaded = snap.docs.length < CHUNK_BATCH_SIZE;

        this.patchEntry(categoryId, {
          items: merged,
          lastDoc,
          fullyLoaded,
          loadingMore: !fullyLoaded,
          source: latest.source,
        });

        if (fullyLoaded) break;

        // Yield to main thread so scroll, typing, and rendering remain responsive
        await new Promise((resolve) => setTimeout(resolve, 45));
      } catch (err) {
        const latest = this.cache().get(categoryId);
        if (latest) {
          this.patchEntry(categoryId, { ...latest, loadingMore: false });
        }
        if (token === this.activeToken) {
          this.errorMessage.set(
            this.formatError(`Background sync paused for "${categoryId}"`, err)
          );
        }
        break;
      }
    }
  }

  async createSnippet(input: SnippetInput): Promise<Snippet> {
    const category = input.category.trim().toLowerCase();
    const docRef = doc(collection(this.firestore, 'snippets'));
    const now = Timestamp.now();

    const existingList = this.cache().get(category)?.items;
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

    const existing = this.cache().get(category);
    if (existing) {
      this.patchEntry(category, {
        ...existing,
        items: [created, ...existing.items],
      });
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
        nextCache.set(prevCategory, {
          ...existing,
          items: existing.items.map((s) => (s.id === snippet.id ? updatedSnippet : s)),
        });
      }
    } else {
      const oldEntry = nextCache.get(prevCategory);
      if (oldEntry) {
        nextCache.set(prevCategory, {
          ...oldEntry,
          items: oldEntry.items.filter((s) => s.id !== snippet.id),
        });
      }
      const newEntry = nextCache.get(nextCategory);
      if (newEntry) {
        nextCache.set(nextCategory, {
          ...newEntry,
          items: [updatedSnippet, ...newEntry.items],
        });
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

    const existing = this.cache().get(snippet.category);
    if (existing) {
      this.patchEntry(snippet.category, {
        ...existing,
        items: existing.items.filter((s) => s.id !== snippet.id),
      });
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

  private patchEntry(categoryId: string, entry: CategoryCacheEntry): void {
    const nextCache = new Map(this.cache());
    nextCache.set(categoryId, entry);
    this.cache.set(nextCache);
  }

  private patchCategoryCount(categoryId: string, value: number, absolute: boolean): void {
    this.categories.update((list) => {
      const updated = list.map((cat) => {
        if (cat.id !== categoryId) return cat;
        const nextCount = absolute ? value : Math.max(0, cat.count + value);
        return { ...cat, count: nextCount, updatedAt: new Date() };
      });
      this.persistCategories(updated);
      return updated;
    });
  }

  private readInitialCategories(): CategorySummary[] {
    if (typeof localStorage !== 'undefined') {
      try {
        const raw = localStorage.getItem(CATEGORIES_CACHE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Array<{
            id: string;
            name: string;
            label: string;
            count: number;
            updatedAt: string | null;
            languageHint: string;
          }>;
          if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed.map((c) => ({
              ...c,
              updatedAt: c.updatedAt ? new Date(c.updatedAt) : null,
            }));
          }
        }
      } catch {
        // Ignore corrupted cache
      }
    }
    return LEGACY_CATEGORIES.map((c) => ({
      id: c.id,
      name: c.id,
      label: c.label,
      count: 0,
      updatedAt: null,
      languageHint: c.languageHint,
    }));
  }

  private persistCategories(items: CategorySummary[]): void {
    if (typeof localStorage === 'undefined') return;
    try {
      localStorage.setItem(CATEGORIES_CACHE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }

  private formatError(prefix: string, err: unknown): string {
    const message = err instanceof Error ? err.message : String(err);
    return `${prefix}: ${message}`;
  }
}
