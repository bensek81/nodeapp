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
} from '@angular/fire/firestore';
import {
  CategorySummary,
  LEGACY_CATEGORIES,
  SavedLink,
  SavedLinkInput,
  Snippet,
  SnippetInput,
} from '../models/snippet.model';
import {
  CacheSource,
  INITIAL_PAGE_SIZE,
  SnippetCacheService,
  toDateSafe,
} from './snippet-cache.service';

const CATEGORIES_CACHE_KEY = 'fsh_categories_cache_v1';

@Injectable({ providedIn: 'root' })
export class SnippetStoreService {
  private readonly firestore = inject(Firestore);
  readonly cacheService = inject(SnippetCacheService);

  private readonly categoriesLoadedOnce = signal<boolean>(false);
  private readonly linksLoaded = signal<boolean>(false);

  readonly categories = signal<CategorySummary[]>(this.readInitialCategories());
  readonly selectedCategoryId = signal<string>('cpp');
  readonly categoriesLoading = signal<boolean>(false);
  readonly linksLoading = signal<boolean>(false);
  readonly errorMessage = signal<string | null>(null);
  readonly links = signal<SavedLink[]>([]);

  constructor() {
    this.cacheService.setExpectedCountLookup(
      (catId) => this.categories().find((c) => c.id === catId)?.count ?? 0
    );
  }

  readonly snippetsLoading = computed<boolean>(() => this.cacheService.activeLoading());
  readonly pagingLoading = computed<boolean>(() => this.cacheService.pagingLoading());
  readonly lastLoadDurationMs = computed<number | null>(() =>
    this.cacheService.lastLoadDurationMs()
  );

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
    return this.cacheService.getState(id)?.items ?? [];
  });

  readonly isActiveCategoryCached = computed<boolean>(() => {
    return this.cacheService.getState(this.selectedCategoryId()) !== undefined;
  });

  readonly isActiveCategoryFullyLoaded = computed<boolean>(() => {
    return this.cacheService.isFullyLoaded(this.selectedCategoryId());
  });

  readonly isStreamingMore = computed<boolean>(() => {
    return this.cacheService.isPrefetching(this.selectedCategoryId());
  });

  readonly streamingStoppedByUser = computed<boolean>(() => {
    return this.cacheService.isPaused(this.selectedCategoryId());
  });

  readonly activeCacheSource = computed<CacheSource | null>(() => {
    return this.cacheService.getState(this.selectedCategoryId())?.source ?? null;
  });

  readonly totalSnippetsCount = computed<number>(() =>
    this.categories().reduce((sum, c) => sum + c.count, 0)
  );

  readonly cachedCategoriesCount = computed<number>(() =>
    this.cacheService.cachedCategoriesCount()
  );

  readonly populatedCategories = computed<CategorySummary[]>(() =>
    this.categories().filter((c) => c.count > 0)
  );

  getCategoryCachedCount(categoryId: string): number {
    return this.cacheService.getCachedCount(categoryId);
  }

  isCategoryFullyCached(categoryId: string): boolean {
    return this.cacheService.isFullyLoaded(categoryId);
  }

  isCategoryPrefetching(categoryId: string): boolean {
    return this.cacheService.isPrefetching(categoryId);
  }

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

  pickBestDefaultCategory(): string {
    const current = this.categories().find((c) => c.id === this.selectedCategoryId());
    if (current && current.count > 0) return current.id;
    const firstPopulated = this.categories().find((c) => c.count > 0);
    return firstPopulated?.id ?? this.selectedCategoryId();
  }

  async selectCategory(
    categoryId: string,
    forceRefresh = false,
    pageSize = INITIAL_PAGE_SIZE
  ): Promise<void> {
    this.selectedCategoryId.set(categoryId);
    this.errorMessage.set(null);
    await this.cacheService.loadCategoryFirstPage(categoryId, pageSize, forceRefresh);

    const err = this.cacheService.lastError();
    if (err) {
      this.errorMessage.set(err);
    }
  }

  async ensurePageLoaded(neededCount: number): Promise<void> {
    await this.cacheService.ensurePageLoaded(this.selectedCategoryId(), neededCount);
  }

  async searchRemoteWhilePartial(tokens: string[]): Promise<Snippet[]> {
    return this.cacheService.searchRemoteWhilePartial(this.selectedCategoryId(), tokens);
  }

  pauseBackgroundStreaming(): void {
    this.cacheService.pausePrefetch(this.selectedCategoryId());
  }

  resumeBackgroundStreaming(): void {
    this.cacheService.resumePrefetch(this.selectedCategoryId());
  }

  async createSnippet(input: SnippetInput): Promise<Snippet> {
    const category = input.category.trim().toLowerCase();
    const docRef = doc(collection(this.firestore, 'snippets'));
    const now = Timestamp.now();

    const existingList = this.cacheService.getState(category)?.items;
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

    this.cacheService.prependSnippet(created);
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

    if (prevCategory === nextCategory) {
      this.cacheService.replaceSnippet(updatedSnippet);
    } else {
      this.cacheService.removeSnippet(prevCategory, snippet.id);
      this.cacheService.prependSnippet(updatedSnippet);
      this.patchCategoryCount(prevCategory, -1, false);
      this.patchCategoryCount(nextCategory, 1, false);
    }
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

    this.cacheService.removeSnippet(snippet.category, snippet.id);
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
