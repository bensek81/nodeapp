import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { distinctUntilChanged, map } from 'rxjs';
import {
  DisplayMode,
  ScoredSnippet,
  Snippet,
  SnippetInput,
} from '../../models/snippet.model';
import { SnippetStoreService } from '../../services/snippet-store.service';
import { INITIAL_PAGE_SIZE } from '../../services/snippet-cache.service';
import { AuthService } from '../../services/auth.service';
import { ExportFormat, ExportService } from '../../services/export.service';
import { CodeBlockComponent } from '../../components/code-block/code-block.component';
import {
  ModalMode,
  SnippetModalComponent,
} from '../../components/snippet-modal/snippet-modal.component';
import { ConfirmDialogComponent } from '../../components/confirm-dialog/confirm-dialog.component';
import { PaginationBarComponent } from '../../components/pagination-bar/pagination-bar.component';

const SEARCH_DEBOUNCE_MS = 300;

function buildMatcher(pattern: string, useRegex: boolean): ((val: string) => boolean) | null {
  const trimmed = pattern.trim();
  if (!trimmed) return null;
  if (useRegex) {
    try {
      const re = new RegExp(trimmed, 'i');
      return (val: string) => re.test(val);
    } catch {
      const lower = trimmed.toLowerCase();
      return (val: string) => val.toLowerCase().includes(lower);
    }
  }
  const lower = trimmed.toLowerCase();
  return (val: string) => val.toLowerCase().includes(lower);
}

@Component({
  selector: 'app-hub',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    CodeBlockComponent,
    SnippetModalComponent,
    ConfirmDialogComponent,
    PaginationBarComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hub.component.html',
  styleUrl: './hub.component.css',
})
export class HubComponent implements OnInit, OnDestroy {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  readonly store = inject(SnippetStoreService);
  readonly auth = inject(AuthService);
  private readonly exportService = inject(ExportService);

  private searchTimer: ReturnType<typeof setTimeout> | null = null;
  readonly skeletonItems = [1, 2, 3, 4, 5, 6];

  // Raw UI input signals (immediate binding) + debounced query signals (300ms)
  readonly keywordInput = signal<string>('');
  readonly searchInput = signal<string>('');
  readonly keywordQuery = signal<string>('');
  readonly searchQuery = signal<string>('');
  readonly remoteSearching = signal<boolean>(false);

  readonly displayMode = signal<DisplayMode>('titles_descriptions');
  readonly maxResults = signal<number>(0);

  // Table Column Filters (for 'all' Full Table View)
  readonly useRegex = signal<boolean>(false);
  readonly colTitleFilter = signal<string>('');
  readonly colDescFilter = signal<string>('');
  readonly colLinkFilter = signal<string>('');
  readonly colDateFilter = signal<string>('');

  // Pagination (default 25 matches Stage 1 initial batch)
  readonly pageSize = signal<number>(INITIAL_PAGE_SIZE);
  readonly currentPage = signal<number>(1);

  // Modal & CRUD state
  readonly modalOpen = signal<boolean>(false);
  readonly modalMode = signal<ModalMode>('view');
  readonly activeSnippet = signal<Snippet | null>(null);
  readonly savingSnippet = signal<boolean>(false);
  readonly actionMessage = signal<string | null>(null);

  // Confirm delete dialog state
  readonly pendingDeleteSnippet = signal<Snippet | null>(null);
  readonly deletingSnippet = signal<boolean>(false);

  constructor() {
    this.route.paramMap
      .pipe(
        map((params) => params.get('category')),
        distinctUntilChanged(),
        takeUntilDestroyed()
      )
      .subscribe((paramCat) => {
        if (paramCat) {
          this.currentPage.set(1);
          void this.store.selectCategory(paramCat, false, this.pageSize());
        }
      });
  }

  async ngOnInit(): Promise<void> {
    const routeCat = this.route.snapshot.paramMap.get('category');
    if (routeCat) {
      // paramMap subscription above already triggered selectCategory(routeCat)
      void this.store.loadCategories();
      return;
    }

    const hasPopulatedLocal = this.store.populatedCategories().length > 0;
    if (hasPopulatedLocal) {
      void this.store.loadCategories();
      await this.store.selectCategory(
        this.store.pickBestDefaultCategory(),
        false,
        this.pageSize()
      );
    } else {
      await this.store.loadCategories();
      await this.store.selectCategory(
        this.store.pickBestDefaultCategory(),
        false,
        this.pageSize()
      );
    }
  }

  ngOnDestroy(): void {
    if (this.searchTimer) {
      clearTimeout(this.searchTimer);
      this.searchTimer = null;
    }
  }

  readonly hasActiveFilters = computed<boolean>(() =>
    Boolean(
      this.keywordQuery().trim() ||
        this.searchQuery().trim() ||
        this.colTitleFilter().trim() ||
        this.colDescFilter().trim() ||
        this.colLinkFilter().trim() ||
        this.colDateFilter().trim()
    )
  );

  /**
   * Only runs full-array scoring/filtering when search or column filters are active.
   * When unfiltered, avoids copying thousands of Snippet objects on every background batch!
   */
  readonly filteredSnippets = computed<ScoredSnippet[]>(() => {
    const snippets = this.store.activeSnippets();
    const cap = this.maxResults();

    if (!this.hasActiveFilters()) {
      const sliced = cap > 0 ? snippets.slice(0, cap) : snippets;
      return sliced.map((s) => ({ ...s, score: 0 }));
    }

    const combinedRaw = [this.keywordQuery().trim(), this.searchQuery().trim()]
      .filter(Boolean)
      .join(' ');

    const tokens = Array.from(
      new Set(
        combinedRaw
          .split(/[\s,;]+/)
          .map((t) => t.trim().toLowerCase())
          .filter(Boolean)
      )
    );

    let scored: ScoredSnippet[];
    if (tokens.length === 0) {
      scored = snippets.map((s) => ({ ...s, score: 0 }));
    } else {
      const phrase = combinedRaw.toLowerCase();
      scored = [];
      for (const s of snippets) {
        const titleLower = s.title.toLowerCase();
        const descLower = s.description.toLowerCase();
        const kwText = s.keywords.join(' ').toLowerCase();

        let bestMatch = 0;
        for (const token of tokens) {
          if (titleLower.includes(token)) bestMatch += 1;
          if (descLower.includes(token)) bestMatch += 1;
          if (kwText.includes(token)) bestMatch += 1;
        }
        if (bestMatch >= 1) {
          if (tokens.length > 1 && titleLower.includes(phrase)) {
            bestMatch += 1;
          }
          scored.push({ ...s, score: bestMatch });
        }
      }
      scored.sort((a, b) => b.score - a.score || a.legacyId - b.legacyId);
    }

    const titleMatcher = buildMatcher(this.colTitleFilter(), this.useRegex());
    const descMatcher = buildMatcher(this.colDescFilter(), this.useRegex());
    const linkMatcher = buildMatcher(this.colLinkFilter(), this.useRegex());
    const dateMatcher = buildMatcher(this.colDateFilter(), this.useRegex());

    if (titleMatcher || descMatcher || linkMatcher || dateMatcher) {
      scored = scored.filter((item) => {
        if (titleMatcher && !titleMatcher(item.title)) return false;
        if (descMatcher && !descMatcher(item.description)) return false;
        if (linkMatcher && !linkMatcher(item.link)) return false;
        if (dateMatcher && !dateMatcher(item.createdAt.toISOString())) return false;
        return true;
      });
    }

    return cap > 0 ? scored.slice(0, cap) : scored;
  });

  readonly totalFiltered = computed<number>(() => {
    if (!this.hasActiveFilters()) {
      const len = this.store.activeSnippets().length;
      const cap = this.maxResults();
      return cap > 0 ? Math.min(len, cap) : len;
    }
    return this.filteredSnippets().length;
  });

  /**
   * Total known count (includes un-prefetched server docs when unfiltered)
   * so Next pagination works seamlessly even during Stage 1/2.
   */
  readonly totalKnownCount = computed<number>(() => {
    if (this.hasActiveFilters()) {
      return this.filteredSnippets().length;
    }
    const cachedLen = this.store.activeSnippets().length;
    const summaryCount = this.store.activeCategory().count;
    const cap = this.maxResults();
    const rawTotal = this.store.isActiveCategoryFullyLoaded()
      ? cachedLen
      : Math.max(cachedLen, summaryCount);
    return cap > 0 ? Math.min(rawTotal, cap) : rawTotal;
  });

  readonly totalPages = computed<number>(() => {
    return Math.max(1, Math.ceil(this.totalKnownCount() / this.pageSize()));
  });

  readonly safePage = computed<number>(() => {
    return Math.min(Math.max(1, this.currentPage()), this.totalPages());
  });

  readonly pageStartItem = computed<number>(() => {
    if (this.pagedSnippets().length === 0) return 0;
    return (this.safePage() - 1) * this.pageSize() + 1;
  });

  readonly pageEndItem = computed<number>(() => {
    if (this.pagedSnippets().length === 0) return 0;
    return (this.safePage() - 1) * this.pageSize() + this.pagedSnippets().length;
  });

  /**
   * O(pageSize) slice when unfiltered so background batch merges never cause lag.
   */
  readonly pagedSnippets = computed<ScoredSnippet[]>(() => {
    const page = this.safePage();
    const size = this.pageSize();
    const start = (page - 1) * size;

    if (!this.hasActiveFilters()) {
      const raw = this.store.activeSnippets();
      const cap = this.maxResults();
      const bounded = cap > 0 ? raw.slice(0, cap) : raw;
      return bounded.slice(start, start + size).map((s) => ({ ...s, score: 0 }));
    }

    return this.filteredSnippets().slice(start, start + size);
  });

  onSearchInputChanged(kind: 'keyword' | 'search', value: string): void {
    if (kind === 'keyword') {
      this.keywordInput.set(value);
    } else {
      this.searchInput.set(value);
    }

    if (this.searchTimer) {
      clearTimeout(this.searchTimer);
    }

    this.searchTimer = setTimeout(() => {
      this.applyDebouncedSearch();
    }, SEARCH_DEBOUNCE_MS);
  }

  applySearchNow(): void {
    if (this.searchTimer) {
      clearTimeout(this.searchTimer);
      this.searchTimer = null;
    }
    this.applyDebouncedSearch();
  }

  private applyDebouncedSearch(): void {
    this.keywordQuery.set(this.keywordInput());
    this.searchQuery.set(this.searchInput());
    this.currentPage.set(1);

    const combinedRaw = [this.keywordInput().trim(), this.searchInput().trim()]
      .filter(Boolean)
      .join(' ');
    const tokens = Array.from(
      new Set(
        combinedRaw
          .split(/[\s,;]+/)
          .map((t) => t.trim().toLowerCase())
          .filter(Boolean)
      )
    );

    if (tokens.length > 0 && !this.store.isActiveCategoryFullyLoaded()) {
      this.remoteSearching.set(true);
      void this.store.searchRemoteWhilePartial(tokens).finally(() => {
        this.remoteSearching.set(false);
      });
    }
  }

  onSearchChange(): void {
    this.currentPage.set(1);
  }

  clearSearch(): void {
    if (this.searchTimer) {
      clearTimeout(this.searchTimer);
      this.searchTimer = null;
    }
    this.keywordInput.set('');
    this.searchInput.set('');
    this.keywordQuery.set('');
    this.searchQuery.set('');
    this.colTitleFilter.set('');
    this.colDescFilter.set('');
    this.colLinkFilter.set('');
    this.colDateFilter.set('');
    this.currentPage.set(1);
  }

  setDisplayMode(mode: DisplayMode): void {
    this.displayMode.set(mode);
  }

  async goToPage(page: number, scrollToTop = false): Promise<void> {
    const clamped = Math.min(Math.max(1, page), this.totalPages());
    this.currentPage.set(clamped);

    if (scrollToTop && typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    if (!this.hasActiveFilters()) {
      const needed = clamped * this.pageSize();
      if (
        needed > this.store.activeSnippets().length &&
        !this.store.isActiveCategoryFullyLoaded()
      ) {
        await this.store.ensurePageLoaded(needed);
      }
    }
  }

  goToLastCachedPage(scrollToTop = false): void {
    const cachedPages = Math.max(
      1,
      Math.ceil(this.totalFiltered() / this.pageSize())
    );
    void this.goToPage(
      this.store.isActiveCategoryFullyLoaded() ? this.totalPages() : cachedPages,
      scrollToTop
    );
  }

  switchToCategory(categoryId: string): void {
    void this.router.navigate(['/c', categoryId]);
  }

  refreshActiveCategory(): void {
    void this.store.selectCategory(this.store.selectedCategoryId(), true, this.pageSize());
  }

  openViewModal(snippet: Snippet): void {
    this.activeSnippet.set(snippet);
    this.modalMode.set('view');
    this.modalOpen.set(true);
  }

  openCreateModal(): void {
    this.activeSnippet.set(null);
    this.modalMode.set('create');
    this.modalOpen.set(true);
  }

  openEditModal(snippet: Snippet): void {
    this.activeSnippet.set(snippet);
    this.modalMode.set('edit');
    this.modalOpen.set(true);
  }

  closeModal(): void {
    this.modalOpen.set(false);
    this.activeSnippet.set(null);
  }

  async handleSaveSnippet(input: SnippetInput): Promise<void> {
    this.savingSnippet.set(true);
    this.actionMessage.set(null);
    try {
      if (this.modalMode() === 'create') {
        await this.store.createSnippet(input);
        this.showToast(`Snippet created in "${input.category}".`);
      } else {
        const existing = this.activeSnippet();
        if (existing) {
          await this.store.updateSnippet(existing, input);
          this.showToast(`Snippet "${input.title}" updated.`);
        }
      }
      this.closeModal();
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      this.showToast(`Error saving snippet: ${msg}`);
    } finally {
      this.savingSnippet.set(false);
    }
  }

  requestDeleteSnippet(snippet: Snippet): void {
    this.pendingDeleteSnippet.set(snippet);
  }

  cancelDeleteSnippet(): void {
    this.pendingDeleteSnippet.set(null);
  }

  async confirmDeleteSnippet(): Promise<void> {
    const snippet = this.pendingDeleteSnippet();
    if (!snippet) return;

    this.deletingSnippet.set(true);
    try {
      await this.store.deleteSnippet(snippet);
      this.pendingDeleteSnippet.set(null);
      this.showToast(`Deleted "${snippet.title}".`);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      this.showToast(`Error deleting snippet: ${msg}`);
    } finally {
      this.deletingSnippet.set(false);
    }
  }

  downloadSingle(snippet: Snippet, format: ExportFormat): void {
    this.exportService.downloadSnippet(snippet, format);
  }

  downloadBulk(format: ExportFormat): void {
    this.exportService.downloadBulkSnippets(
      this.filteredSnippets(),
      this.store.selectedCategoryId(),
      format
    );
  }

  private showToast(msg: string): void {
    this.actionMessage.set(msg);
    setTimeout(() => {
      if (this.actionMessage() === msg) {
        this.actionMessage.set(null);
      }
    }, 3500);
  }
}
