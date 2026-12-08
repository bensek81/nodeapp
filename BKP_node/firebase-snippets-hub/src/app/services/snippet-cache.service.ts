import { Injectable, computed, inject, signal } from '@angular/core';
import {
  DocumentData,
  Firestore,
  QueryDocumentSnapshot,
  Timestamp,
  collection,
  getDocs,
  getDocsFromCache,
  getDocsFromServer,
  limit,
  orderBy,
  query,
  startAfter,
  where,
} from '@angular/fire/firestore';
import { Snippet } from '../models/snippet.model';

export const INITIAL_PAGE_SIZE = 25;
export const BACKGROUND_BATCH_SIZE = 250;
export const BACKGROUND_DELAY_MS = 150;
export const SESSION_READ_CAP = 18000;

export type CacheSource = 'memory' | 'indexeddb' | 'server';

export interface CategoryCacheState {
  items: Snippet[];
  itemIds: Set<string>;
  lastDoc: QueryDocumentSnapshot<DocumentData> | null;
  fullyLoaded: boolean;
  prefetching: boolean;
  paused: boolean;
  source: CacheSource;
}

export function toDateSafe(value: unknown): Date {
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

export function mapDocToSnippet(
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

function scheduleIdleYield(delayMs: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (
        typeof window !== 'undefined' &&
        typeof (window as unknown as { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number })
          .requestIdleCallback === 'function'
      ) {
        (
          window as unknown as {
            requestIdleCallback: (cb: () => void, opts?: { timeout: number }) => number;
          }
        ).requestIdleCallback(() => resolve(), { timeout: 250 });
      } else {
        resolve();
      }
    }, delayMs);
  });
}

@Injectable({ providedIn: 'root' })
export class SnippetCacheService {
  private readonly firestore = inject(Firestore);

  private readonly cacheMap = signal<ReadonlyMap<string, CategoryCacheState>>(new Map());
  private readonly sessionReads = signal<number>(0);
  private readonly quotaReached = signal<boolean>(false);

  private activeToken = 0;
  private activeCategoryId = '';
  private expectedCountLookup: (categoryId: string) => number = () => 0;

  readonly activeLoading = signal<boolean>(false);
  readonly pagingLoading = signal<boolean>(false);
  readonly lastLoadDurationMs = signal<number | null>(null);
  readonly lastError = signal<string | null>(null);

  readonly sessionReadsCount = this.sessionReads.asReadonly();
  readonly isQuotaGuardActive = this.quotaReached.asReadonly();

  readonly cachedCategoriesCount = computed<number>(() => {
    let count = 0;
    for (const entry of this.cacheMap().values()) {
      if (entry.items.length > 0) count++;
    }
    return count;
  });

  setExpectedCountLookup(fn: (categoryId: string) => number): void {
    this.expectedCountLookup = fn;
  }

  getState(categoryId: string): CategoryCacheState | undefined {
    return this.cacheMap().get(categoryId);
  }

  getCachedCount(categoryId: string): number {
    return this.cacheMap().get(categoryId)?.items.length ?? 0;
  }

  isFullyLoaded(categoryId: string): boolean {
    return this.cacheMap().get(categoryId)?.fullyLoaded ?? false;
  }

  isPrefetching(categoryId: string): boolean {
    return this.cacheMap().get(categoryId)?.prefetching ?? false;
  }

  isPaused(categoryId: string): boolean {
    return this.cacheMap().get(categoryId)?.paused ?? false;
  }

  /**
   * Stage 1: Instant First Page (< 150ms).
   * Fetches only `limit(pageSize)` (default 25) so UI paints immediately,
   * then kicks off Stage 2 non-blocking background prefetching.
   */
  async loadCategoryFirstPage(
    categoryId: string,
    pageSize = INITIAL_PAGE_SIZE,
    forceRefresh = false
  ): Promise<void> {
    const token = ++this.activeToken;
    this.activeCategoryId = categoryId;
    this.lastError.set(null);

    // Pause prefetch flags on all other categories immediately
    this.markOtherCategoriesIdle(categoryId);

    const startedAt = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const existing = this.cacheMap().get(categoryId);

    // 1) In-memory cache hit -> 0ms, 0 Firestore reads
    if (!forceRefresh && existing && (existing.items.length >= pageSize || existing.fullyLoaded)) {
      this.patchState(categoryId, {
        ...existing,
        source: 'memory',
        prefetching: false,
      });
      this.lastLoadDurationMs.set(0);
      this.activeLoading.set(false);
      if (!existing.fullyLoaded && !existing.paused && existing.lastDoc) {
        void this.runBackgroundPrefetch(categoryId, token);
      }
      return;
    }

    // Set loading synchronously before awaiting IndexedDB so UI never flashes empty-state
    this.activeLoading.set(true);

    const batchLimit = Math.max(INITIAL_PAGE_SIZE, pageSize);
    const snippetsCol = collection(this.firestore, 'snippets');
    const firstPageQuery = query(
      snippetsCol,
      where('category', '==', categoryId),
      orderBy('legacyId', 'asc'),
      limit(batchLimit)
    );

    // 2) Try fast bounded IndexedDB cache first (only `limit(pageSize)` -> zero main-thread freeze)
    if (!forceRefresh) {
      try {
        const cacheSnap = await getDocsFromCache(firstPageQuery);
        if (token !== this.activeToken) return;

        if (!cacheSnap.empty) {
          const items = cacheSnap.docs.map((d) => mapDocToSnippet(d, categoryId));
          const lastDoc = cacheSnap.docs[cacheSnap.docs.length - 1] ?? null;
          const expectedCount = this.expectedCountLookup(categoryId);
          const fullyLoaded =
            items.length < batchLimit && (expectedCount === 0 || items.length >= expectedCount);

          this.patchState(categoryId, {
            items,
            itemIds: new Set(items.map((s) => s.id)),
            lastDoc,
            fullyLoaded,
            prefetching: false,
            paused: false,
            source: 'indexeddb',
          });
          this.lastLoadDurationMs.set(
            Math.round(
              (typeof performance !== 'undefined' ? performance.now() : Date.now()) -
                startedAt
            )
          );
          this.activeLoading.set(false);

          if (!fullyLoaded && lastDoc) {
            void this.runBackgroundPrefetch(categoryId, token);
          }
          return;
        }
      } catch {
        // Cache miss -> proceed to fast server query
      }
    }

    // 3) Stage 1 server fetch: ONLY first `limit(pageSize)` documents
    try {
      let snap;
      try {
        snap = await getDocsFromServer(firstPageQuery);
      } catch {
        snap = await getDocs(firstPageQuery);
      }
      if (token !== this.activeToken) return;

      this.recordReads(snap.docs.length);
      const items = snap.docs.map((d) => mapDocToSnippet(d, categoryId));
      const lastDoc = snap.docs[snap.docs.length - 1] ?? null;
      const fullyLoaded = snap.docs.length < batchLimit;

      this.patchState(categoryId, {
        items,
        itemIds: new Set(items.map((s) => s.id)),
        lastDoc,
        fullyLoaded,
        prefetching: false,
        paused: false,
        source: 'server',
      });

      this.lastLoadDurationMs.set(
        Math.round(
          (typeof performance !== 'undefined' ? performance.now() : Date.now()) -
            startedAt
        )
      );
      this.activeLoading.set(false);

      if (!fullyLoaded && lastDoc) {
        void this.runBackgroundPrefetch(categoryId, token);
      }
    } catch (err) {
      if (token === this.activeToken) {
        const msg = err instanceof Error ? err.message : String(err);
        this.lastError.set(`Failed to load "${categoryId}" snippets: ${msg}`);
        this.activeLoading.set(false);
      }
    }
  }

  /**
   * Stage 2: Silent Non-Blocking Background Prefetching.
   * Streams batches of 250 with `150ms` + `requestIdleCallback` yields.
   */
  private async runBackgroundPrefetch(categoryId: string, token: number): Promise<void> {
    const snippetsCol = collection(this.firestore, 'snippets');

    while (token === this.activeToken && this.activeCategoryId === categoryId) {
      const current = this.cacheMap().get(categoryId);
      if (!current || current.fullyLoaded || current.paused || !current.lastDoc) {
        break;
      }

      if (this.sessionReads() >= SESSION_READ_CAP) {
        this.quotaReached.set(true);
        this.patchState(categoryId, { ...current, prefetching: false, paused: true });
        break;
      }

      this.patchState(categoryId, { ...current, prefetching: true });

      // Yield to browser idle time before next batch so UI stays 100% responsive
      await scheduleIdleYield(BACKGROUND_DELAY_MS);
      if (token !== this.activeToken || this.activeCategoryId !== categoryId) {
        this.clearPrefetchFlag(categoryId);
        break;
      }

      const latestBeforeFetch = this.cacheMap().get(categoryId);
      if (
        !latestBeforeFetch ||
        latestBeforeFetch.fullyLoaded ||
        latestBeforeFetch.paused ||
        !latestBeforeFetch.lastDoc
      ) {
        this.clearPrefetchFlag(categoryId);
        break;
      }

      try {
        const { docs, fromCache } = await this.fetchNextBatch(
          snippetsCol,
          categoryId,
          latestBeforeFetch.lastDoc,
          BACKGROUND_BATCH_SIZE,
          latestBeforeFetch.source === 'server'
        );

        if (token !== this.activeToken || this.activeCategoryId !== categoryId) {
          this.clearPrefetchFlag(categoryId);
          break;
        }

        if (!fromCache) {
          this.recordReads(docs.length);
        }

        const latest = this.cacheMap().get(categoryId);
        if (!latest) break;

        const nextLastDoc = docs[docs.length - 1] ?? null;
        // Loop guard: stop if cursor didn't advance
        if (nextLastDoc && latest.lastDoc && nextLastDoc.id === latest.lastDoc.id) {
          this.patchState(categoryId, { ...latest, fullyLoaded: true, prefetching: false });
          break;
        }

        const mergedItems = latest.items.slice();
        const mergedIds = new Set(latest.itemIds);
        for (const docSnap of docs) {
          if (!mergedIds.has(docSnap.id)) {
            mergedIds.add(docSnap.id);
            mergedItems.push(mapDocToSnippet(docSnap, categoryId));
          }
        }

        const fullyLoaded = docs.length < BACKGROUND_BATCH_SIZE;
        this.patchState(categoryId, {
          items: mergedItems,
          itemIds: mergedIds,
          lastDoc: nextLastDoc ?? latest.lastDoc,
          fullyLoaded,
          prefetching: !fullyLoaded,
          paused: false,
          source: fromCache && latest.source !== 'server' ? 'indexeddb' : latest.source,
        });

        if (fullyLoaded) break;
      } catch (err) {
        const latest = this.cacheMap().get(categoryId);
        if (latest) {
          this.patchState(categoryId, { ...latest, prefetching: false });
        }
        if (token === this.activeToken) {
          const msg = err instanceof Error ? err.message : String(err);
          this.lastError.set(`Background prefetch paused for "${categoryId}": ${msg}`);
        }
        break;
      }
    }
  }

  /**
   * On-demand pagination fetch: when user jumps to a page not yet prefetched,
   * fetch immediately up to `neededCount` via `startAfter(lastDoc)`.
   */
  async ensurePageLoaded(categoryId: string, neededCount: number): Promise<void> {
    const current = this.cacheMap().get(categoryId);
    if (!current || current.fullyLoaded || current.items.length >= neededCount) {
      return;
    }

    this.pagingLoading.set(true);
    const snippetsCol = collection(this.firestore, 'snippets');
    const token = this.activeToken;

    try {
      while (token === this.activeToken) {
        const latest = this.cacheMap().get(categoryId);
        if (!latest || latest.fullyLoaded || !latest.lastDoc || latest.items.length >= neededCount) {
          break;
        }

        const delta = Math.max(50, Math.min(250, neededCount - latest.items.length));
        const { docs, fromCache } = await this.fetchNextBatch(
          snippetsCol,
          categoryId,
          latest.lastDoc,
          delta,
          false
        );

        if (!fromCache) {
          this.recordReads(docs.length);
        }

        const refreshed = this.cacheMap().get(categoryId);
        if (!refreshed) break;

        const mergedItems = refreshed.items.slice();
        const mergedIds = new Set(refreshed.itemIds);
        for (const docSnap of docs) {
          if (!mergedIds.has(docSnap.id)) {
            mergedIds.add(docSnap.id);
            mergedItems.push(mapDocToSnippet(docSnap, categoryId));
          }
        }

        const nextLastDoc = docs[docs.length - 1] ?? refreshed.lastDoc;
        const fullyLoaded = docs.length < delta;

        this.patchState(categoryId, {
          ...refreshed,
          items: mergedItems,
          itemIds: mergedIds,
          lastDoc: nextLastDoc,
          fullyLoaded,
        });

        if (fullyLoaded || docs.length === 0) break;
      }
    } finally {
      this.pagingLoading.set(false);
    }
  }

  /**
   * Lightweight Firestore query (limit 50) while category is still partially cached,
   * matching keywords (`array-contains-any`) and title prefix, merged into cache.
   */
  async searchRemoteWhilePartial(categoryId: string, tokens: string[]): Promise<Snippet[]> {
    const state = this.cacheMap().get(categoryId);
    if (!state || state.fullyLoaded || tokens.length === 0) {
      return [];
    }

    const snippetsCol = collection(this.firestore, 'snippets');
    const remoteHits: Snippet[] = [];
    const seen = new Set<string>();

    // 1) Keywords array-contains-any (up to 10 tokens)
    try {
      const kwQuery = query(
        snippetsCol,
        where('category', '==', categoryId),
        where('keywords', 'array-contains-any', tokens.slice(0, 10)),
        limit(50)
      );
      const snap = await getDocs(kwQuery);
      this.recordReads(snap.docs.length);
      for (const docSnap of snap.docs) {
        if (!seen.has(docSnap.id)) {
          seen.add(docSnap.id);
          remoteHits.push(mapDocToSnippet(docSnap, categoryId));
        }
      }
    } catch {
      // Index may still be building or offline — degrade gracefully to in-memory cache
    }

    // 2) Title prefix query on first token (raw + capitalized)
    const first = tokens[0];
    if (first && first.length >= 2) {
      const prefixes = Array.from(
        new Set([first, first.charAt(0).toUpperCase() + first.slice(1)])
      );
      for (const prefix of prefixes) {
        try {
          const titleQuery = query(
            snippetsCol,
            where('category', '==', categoryId),
            where('title', '>=', prefix),
            where('title', '<=', prefix + '\uf8ff'),
            limit(25)
          );
          const snap = await getDocs(titleQuery);
          this.recordReads(snap.docs.length);
          for (const docSnap of snap.docs) {
            if (!seen.has(docSnap.id)) {
              seen.add(docSnap.id);
              remoteHits.push(mapDocToSnippet(docSnap, categoryId));
            }
          }
        } catch {
          // Degrade gracefully
        }
      }
    }

    // Merge remote hits into in-memory items so pagination/modals see them
    // without moving the sequential `lastDoc` cursor.
    if (remoteHits.length > 0) {
      const latest = this.cacheMap().get(categoryId);
      if (latest) {
        const mergedItems = latest.items.slice();
        const mergedIds = new Set(latest.itemIds);
        let added = 0;
        for (const hit of remoteHits) {
          if (!mergedIds.has(hit.id)) {
            mergedIds.add(hit.id);
            mergedItems.push(hit);
            added++;
          }
        }
        if (added > 0) {
          this.patchState(categoryId, {
            ...latest,
            items: mergedItems,
            itemIds: mergedIds,
          });
        }
      }
    }

    return remoteHits;
  }

  pausePrefetch(categoryId = this.activeCategoryId): void {
    const current = this.cacheMap().get(categoryId);
    if (current) {
      this.patchState(categoryId, { ...current, paused: true, prefetching: false });
    }
  }

  resumePrefetch(categoryId = this.activeCategoryId): void {
    const current = this.cacheMap().get(categoryId);
    if (!current || current.fullyLoaded || !current.lastDoc) return;
    // Allow user to override session cap explicitly if they click Resume
    if (this.quotaReached()) {
      this.quotaReached.set(false);
      this.sessionReads.set(0);
    }
    this.patchState(categoryId, { ...current, paused: false });
    if (categoryId === this.activeCategoryId) {
      void this.runBackgroundPrefetch(categoryId, this.activeToken);
    }
  }

  prependSnippet(snippet: Snippet): void {
    const current = this.cacheMap().get(snippet.category);
    if (!current) return;
    if (current.itemIds.has(snippet.id)) return;
    const nextIds = new Set(current.itemIds);
    nextIds.add(snippet.id);
    this.patchState(snippet.category, {
      ...current,
      items: [snippet, ...current.items],
      itemIds: nextIds,
    });
  }

  replaceSnippet(snippet: Snippet): void {
    const current = this.cacheMap().get(snippet.category);
    if (!current) return;
    this.patchState(snippet.category, {
      ...current,
      items: current.items.map((s) => (s.id === snippet.id ? snippet : s)),
    });
  }

  removeSnippet(categoryId: string, snippetId: string): void {
    const current = this.cacheMap().get(categoryId);
    if (!current) return;
    const nextIds = new Set(current.itemIds);
    nextIds.delete(snippetId);
    this.patchState(categoryId, {
      ...current,
      items: current.items.filter((s) => s.id !== snippetId),
      itemIds: nextIds,
    });
  }

  private async fetchNextBatch(
    snippetsCol: ReturnType<typeof collection>,
    categoryId: string,
    afterDoc: QueryDocumentSnapshot<DocumentData>,
    batchSize: number,
    preferServer: boolean
  ): Promise<{ docs: QueryDocumentSnapshot<DocumentData>[]; fromCache: boolean }> {
    const nextQuery = query(
      snippetsCol,
      where('category', '==', categoryId),
      orderBy('legacyId', 'asc'),
      startAfter(afterDoc),
      limit(batchSize)
    );

    if (!preferServer) {
      try {
        const cacheSnap = await getDocsFromCache(nextQuery);
        if (cacheSnap.docs.length === batchSize) {
          return { docs: cacheSnap.docs, fromCache: true };
        }
        const expected = this.expectedCountLookup(categoryId);
        const currentCount = this.cacheMap().get(categoryId)?.items.length ?? 0;
        if (
          cacheSnap.docs.length > 0 &&
          expected > 0 &&
          currentCount + cacheSnap.docs.length >= expected
        ) {
          return { docs: cacheSnap.docs, fromCache: true };
        }
      } catch {
        // Fall back to server
      }
    }

    const serverSnap = await getDocs(nextQuery);
    return { docs: serverSnap.docs, fromCache: false };
  }

  private markOtherCategoriesIdle(activeId: string): void {
    const next = new Map(this.cacheMap());
    let changed = false;
    for (const [id, entry] of next.entries()) {
      if (id !== activeId && entry.prefetching) {
        next.set(id, { ...entry, prefetching: false });
        changed = true;
      }
    }
    if (changed) {
      this.cacheMap.set(next);
    }
  }

  private clearPrefetchFlag(categoryId: string): void {
    const entry = this.cacheMap().get(categoryId);
    if (entry?.prefetching) {
      this.patchState(categoryId, { ...entry, prefetching: false });
    }
  }

  private patchState(categoryId: string, state: CategoryCacheState): void {
    const next = new Map(this.cacheMap());
    next.set(categoryId, state);
    this.cacheMap.set(next);
  }

  private recordReads(count: number): void {
    if (count > 0) {
      this.sessionReads.update((v) => v + count);
    }
  }
}
