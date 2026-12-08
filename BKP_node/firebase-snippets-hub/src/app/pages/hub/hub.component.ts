import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  DisplayMode,
  ScoredSnippet,
  Snippet,
  SnippetInput,
} from '../../models/snippet.model';
import { SnippetStoreService } from '../../services/snippet-store.service';
import { AuthService } from '../../services/auth.service';
import { ExportFormat, ExportService } from '../../services/export.service';
import { CodeBlockComponent } from '../../components/code-block/code-block.component';
import {
  ModalMode,
  SnippetModalComponent,
} from '../../components/snippet-modal/snippet-modal.component';
import { ConfirmDialogComponent } from '../../components/confirm-dialog/confirm-dialog.component';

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
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './hub.component.html',
  styleUrl: './hub.component.css',
})
export class HubComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  readonly store = inject(SnippetStoreService);
  readonly auth = inject(AuthService);
  private readonly exportService = inject(ExportService);

  private readonly routeParams = toSignal(this.route.paramMap);
  readonly skeletonItems = [1, 2, 3, 4, 5, 6];

  // Search & Display Controls
  readonly keywordQuery = signal<string>('');
  readonly searchQuery = signal<string>('');
  readonly displayMode = signal<DisplayMode>('titles_descriptions');
  readonly maxResults = signal<number>(100);

  // Table Column Filters (for 'all' Full Table View)
  readonly useRegex = signal<boolean>(false);
  readonly colTitleFilter = signal<string>('');
  readonly colDescFilter = signal<string>('');
  readonly colLinkFilter = signal<string>('');
  readonly colDateFilter = signal<string>('');

  // Pagination
  readonly pageSize = signal<number>(25);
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
    effect(() => {
      const paramCat = this.routeParams()?.get('category');
      if (paramCat) {
        void this.store.selectCategory(paramCat);
        this.currentPage.set(1);
      }
    });
  }

  async ngOnInit(): Promise<void> {
    const routeCat = this.route.snapshot.paramMap.get('category');
    const hasPopulatedLocal = this.store.populatedCategories().length > 0;

    if (routeCat) {
      // Load route category immediately in parallel with background categories refresh
      void this.store.loadCategories();
      await this.store.selectCategory(routeCat);
      return;
    }

    if (hasPopulatedLocal) {
      // Instant paint from localStorage categories -> 0ms wait before IndexedDB / limit(50) fetch
      void this.store.loadCategories();
      await this.store.selectCategory(this.store.pickBestDefaultCategory());
    } else {
      await this.store.loadCategories();
      await this.store.selectCategory(this.store.pickBestDefaultCategory());
    }
  }

  /**
   * Replicates legacy best_match scoring across title, description, and keywords.
   */
  readonly filteredSnippets = computed<ScoredSnippet[]>(() => {
    const snippets = this.store.activeSnippets();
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
      scored.sort(
        (a, b) => b.score - a.score || a.legacyId - b.legacyId
      );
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

    const cap = this.maxResults();
    return cap > 0 ? scored.slice(0, cap) : scored;
  });

  readonly totalFiltered = computed<number>(() => this.filteredSnippets().length);

  readonly totalPages = computed<number>(() => {
    const total = this.totalFiltered();
    const size = this.pageSize();
    return Math.max(1, Math.ceil(total / size));
  });

  readonly safePage = computed<number>(() => {
    return Math.min(Math.max(1, this.currentPage()), this.totalPages());
  });

  readonly pagedSnippets = computed<ScoredSnippet[]>(() => {
    const page = this.safePage();
    const size = this.pageSize();
    const start = (page - 1) * size;
    return this.filteredSnippets().slice(start, start + size);
  });

  readonly hasActiveFilters = computed<boolean>(() =>
    Boolean(
      this.keywordQuery() ||
        this.searchQuery() ||
        this.colTitleFilter() ||
        this.colDescFilter() ||
        this.colLinkFilter() ||
        this.colDateFilter()
    )
  );

  onSearchChange(): void {
    this.currentPage.set(1);
  }

  clearSearch(): void {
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

  goToPage(page: number): void {
    const clamped = Math.min(Math.max(1, page), this.totalPages());
    this.currentPage.set(clamped);
  }

  switchToCategory(categoryId: string): void {
    void this.router.navigate(['/c', categoryId]);
  }

  refreshActiveCategory(): void {
    void this.store.selectCategory(this.store.selectedCategoryId(), true);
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
