import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HubComponent } from './hub.component';
import { SnippetStoreService } from '../../services/snippet-store.service';
import { AuthService } from '../../services/auth.service';
import { ExportService } from '../../services/export.service';
import { CategorySummary, Snippet } from '../../models/snippet.model';

const SAMPLE_CATEGORIES: CategorySummary[] = [
  { id: 'cpp', name: 'cpp', label: 'C++', count: 2, updatedAt: null, languageHint: 'cpp' },
  { id: 'css', name: 'css', label: 'CSS', count: 0, updatedAt: null, languageHint: 'css' },
];

const SAMPLE_SNIPPETS: Snippet[] = [
  {
    id: 'cpp_1',
    category: 'cpp',
    legacyId: 1,
    title: 'Vector Sort Example',
    description: 'std::sort(v.begin(), v.end());',
    link: 'https://cppreference.com/sort',
    keywords: ['stl', 'algorithm'],
    createdAt: new Date('2025-02-10T10:00:00Z'),
  },
  {
    id: 'cpp_2',
    category: 'cpp',
    legacyId: 2,
    title: 'File Stream Reader',
    description: 'std::ifstream file("data.txt");',
    link: '',
    keywords: ['io', 'file'],
    createdAt: new Date('2025-02-11T10:00:00Z'),
  },
];

describe('HubComponent', () => {
  let mockStore: Record<string, unknown>;
  let mockAuth: { isAdmin: ReturnType<typeof signal<boolean>> };
  let mockExport: {
    downloadSnippet: ReturnType<typeof vi.fn>;
    downloadBulkSnippets: ReturnType<typeof vi.fn>;
  };

  beforeEach(async () => {
    const activeSnippetsSig = signal<Snippet[]>(SAMPLE_SNIPPETS);
    const categoriesSig = signal<CategorySummary[]>(SAMPLE_CATEGORIES);
    const snippetsLoadingSig = signal<boolean>(false);

    mockStore = {
      categories: categoriesSig,
      selectedCategoryId: signal('cpp'),
      activeCategory: signal(SAMPLE_CATEGORIES[0]),
      activeSnippets: activeSnippetsSig,
      populatedCategories: signal([SAMPLE_CATEGORIES[0]]),
      snippetsLoading: snippetsLoadingSig,
      pagingLoading: signal(false),
      isActiveCategoryCached: signal(true),
      isActiveCategoryFullyLoaded: signal(true),
      isStreamingMore: signal(false),
      streamingStoppedByUser: signal(false),
      activeCacheSource: signal('indexeddb'),
      lastLoadDurationMs: signal(4),
      errorMessage: signal(null),
      cacheService: {
        isQuotaGuardActive: signal(false),
      },
      loadCategories: vi.fn().mockResolvedValue(undefined),
      pickBestDefaultCategory: vi.fn().mockReturnValue('cpp'),
      selectCategory: vi.fn().mockResolvedValue(undefined),
      ensurePageLoaded: vi.fn().mockResolvedValue(undefined),
      searchRemoteWhilePartial: vi.fn().mockResolvedValue([]),
      pauseBackgroundStreaming: vi.fn(),
      resumeBackgroundStreaming: vi.fn(),
      createSnippet: vi.fn().mockResolvedValue(SAMPLE_SNIPPETS[0]),
      updateSnippet: vi.fn().mockResolvedValue(SAMPLE_SNIPPETS[0]),
      deleteSnippet: vi.fn().mockResolvedValue(undefined),
    };

    mockAuth = { isAdmin: signal(false) };
    mockExport = {
      downloadSnippet: vi.fn(),
      downloadBulkSnippets: vi.fn(),
    };

    await TestBed.configureTestingModule({
      imports: [HubComponent],
      providers: [
        provideRouter([]),
        { provide: SnippetStoreService, useValue: mockStore },
        { provide: AuthService, useValue: mockAuth },
        { provide: ExportService, useValue: mockExport },
      ],
    }).compileComponents();
  });

  it('renders skeleton loaders while initial snippets are loading', () => {
    const fixture = TestBed.createComponent(HubComponent);
    (mockStore['snippetsLoading'] as ReturnType<typeof signal<boolean>>).set(true);
    fixture.detectChanges();

    const skeletons = fixture.nativeElement.querySelectorAll('.skeleton-card');
    expect(skeletons.length).toBe(6);
  });

  it('debounces search input by 300ms, scores across title/desc/keywords, and handles empty search', async () => {
    vi.useFakeTimers();
    try {
      const fixture = TestBed.createComponent(HubComponent);
      fixture.detectChanges();

      fixture.componentInstance.onSearchInputChanged('search', 'algorithm');
      // Not applied immediately before 300ms
      expect(fixture.componentInstance.searchQuery()).toBe('');

      await vi.advanceTimersByTimeAsync(310);
      fixture.detectChanges();

      expect(fixture.componentInstance.filteredSnippets().length).toBe(1);
      expect(fixture.componentInstance.filteredSnippets()[0].id).toBe('cpp_1');

      fixture.componentInstance.onSearchInputChanged('search', 'nonexistent_xyz_token');
      await vi.advanceTimersByTimeAsync(310);
      fixture.detectChanges();

      expect(fixture.componentInstance.filteredSnippets().length).toBe(0);
      expect(fixture.nativeElement.querySelector('.empty-box')?.textContent).toContain(
        'No snippets matched'
      );
    } finally {
      vi.useRealTimers();
    }
  });

  it('switches across all 4 display modes including Full Table View with regex filter', () => {
    const fixture = TestBed.createComponent(HubComponent);
    fixture.detectChanges();

    fixture.componentInstance.setDisplayMode('titles');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('.title-row').length).toBe(2);

    fixture.componentInstance.setDisplayMode('titles_links');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('.title-link-row').length).toBe(2);

    fixture.componentInstance.setDisplayMode('all');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.data-table')).toBeTruthy();

    fixture.componentInstance.useRegex.set(true);
    fixture.componentInstance.colTitleFilter.set('^Vector');
    fixture.detectChanges();
    expect(fixture.componentInstance.filteredSnippets().length).toBe(1);
  });

  it('opens in-app ConfirmDialog instead of window.confirm for Admin delete', async () => {
    mockAuth.isAdmin.set(true);
    const fixture = TestBed.createComponent(HubComponent);
    fixture.detectChanges();

    fixture.componentInstance.requestDeleteSnippet(SAMPLE_SNIPPETS[0]);
    fixture.detectChanges();

    const dialog = fixture.nativeElement.querySelector('app-confirm-dialog');
    expect(dialog).toBeTruthy();

    await fixture.componentInstance.confirmDeleteSnippet();
    expect(mockStore['deleteSnippet']).toHaveBeenCalledWith(SAMPLE_SNIPPETS[0]);
  });

  it('renders synchronized top & bottom pagination bars and smooth-scrolls to top on bottom change', async () => {
    const manySnippets: Snippet[] = Array.from({ length: 30 }, (_, i) => ({
      id: `cpp_${i + 1}`,
      category: 'cpp',
      legacyId: i + 1,
      title: `Snippet ${i + 1}`,
      description: 'int x = 1;',
      link: '',
      keywords: [],
      createdAt: new Date('2025-02-10T10:00:00Z'),
    }));
    (mockStore['activeSnippets'] as ReturnType<typeof signal<Snippet[]>>).set(manySnippets);
    (mockStore['activeCategory'] as ReturnType<typeof signal<CategorySummary>>).set({
      id: 'cpp',
      name: 'cpp',
      label: 'C++',
      count: 30,
      updatedAt: null,
      languageHint: 'cpp',
    });

    const scrollSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});

    const fixture = TestBed.createComponent(HubComponent);
    fixture.detectChanges();

    const topBar = fixture.nativeElement.querySelector('[data-testid="pagination-top"]') as HTMLElement;
    const bottomBar = fixture.nativeElement.querySelector('[data-testid="pagination-bottom"]') as HTMLElement;
    expect(topBar).toBeTruthy();
    expect(bottomBar).toBeTruthy();
    expect(topBar.textContent).toContain('Page 1 / 2');
    expect(bottomBar.textContent).toContain('Page 1 / 2');

    // Click Next from bottom pagination bar
    (bottomBar.querySelector('[data-testid="pager-next"]') as HTMLButtonElement).click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(scrollSpy).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
    expect(topBar.textContent).toContain('Page 2 / 2');
    expect(bottomBar.textContent).toContain('Page 2 / 2');

    scrollSpy.mockRestore();
  });
});
