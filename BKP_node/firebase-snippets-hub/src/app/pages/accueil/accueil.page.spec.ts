/**
 * ============================================================================
 * FICHIER : src/app/pages/accueil/accueil.page.spec.ts
 * ----------------------------------------------------------------------------
 * 1. Ce que fait ce fichier :
 *    Teste la page principale `PageAccueilHub` : squelettes de chargement,
 *    recherche avec délai de 300ms et score `best_match`, 4 modes d'affichage,
 *    dialogue de confirmation de suppression et double barre de pagination.
 *
 * 2. Comment il se connecte au reste de l'application :
 *    Teste `PageAccueilHub` avec des services simulés (`ServiceStockageSnippets`,
 *    `ServiceAuth`, `ServiceExport`).
 * ============================================================================
 */

import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PageAccueilHub } from './accueil.page';
import { ServiceStockageSnippets } from '../../services/service-stockage-snippets';
import { ServiceAuth } from '../../services/service-auth';
import { ServiceExport } from '../../services/service-export';
import { ResumeCategorie, Snippet } from '../../modeles/snippet.modele';

const CATEGORIES_EXEMPLES: ResumeCategorie[] = [
  { id: 'cpp', name: 'cpp', libelle: 'C++', count: 2, updatedAt: null, indiceLangage: 'cpp' },
  { id: 'css', name: 'css', libelle: 'CSS', count: 0, updatedAt: null, indiceLangage: 'css' },
];

const SNIPPETS_EXEMPLES: Snippet[] = [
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

describe('PageAccueilHub', () => {
  let fauxStockage: Record<string, unknown>;
  let fauxAuth: { estConnecteAdmin: ReturnType<typeof signal<boolean>> };
  let fauxExport: {
    telechargerFichierCode: ReturnType<typeof vi.fn>;
    telechargerLotSnippets: ReturnType<typeof vi.fn>;
  };

  beforeEach(async () => {
    const signalSnippets = signal<Snippet[]>(SNIPPETS_EXEMPLES);
    const signalCategories = signal<ResumeCategorie[]>(CATEGORIES_EXEMPLES);
    const signalChargement = signal<boolean>(false);

    fauxStockage = {
      listeCategories: signalCategories,
      idCategorieActive: signal('cpp'),
      categorieActive: signal(CATEGORIES_EXEMPLES[0]),
      snippetsActifs: signalSnippets,
      categoriesPeuplees: signal([CATEGORIES_EXEMPLES[0]]),
      chargementSnippets: signalChargement,
      chargementPagination: signal(false),
      categorieActiveEnCache: signal(true),
      categorieActiveComplete: signal(true),
      chargementArrierePlanActif: signal(false),
      chargementArrierePlanEnPause: signal(false),
      sourceCacheActive: signal('indexeddb'),
      dureeChargementMs: signal(4),
      messageErreur: signal(null),
      serviceCache: {
        gardeQuotaActive: signal(false),
      },
      chargerCategories: vi.fn().mockResolvedValue(undefined),
      choisirMeilleureCategorieParDefaut: vi.fn().mockReturnValue('cpp'),
      selectionnerCategorie: vi.fn().mockResolvedValue(undefined),
      chargerJusquaPage: vi.fn().mockResolvedValue(undefined),
      rechercherSurFirestoreSiPartiel: vi.fn().mockResolvedValue([]),
      mettreEnPauseChargement: vi.fn(),
      reprendreChargement: vi.fn(),
      creerSnippet: vi.fn().mockResolvedValue(SNIPPETS_EXEMPLES[0]),
      modifierSnippet: vi.fn().mockResolvedValue(SNIPPETS_EXEMPLES[0]),
      supprimerSnippet: vi.fn().mockResolvedValue(undefined),
    };

    fauxAuth = { estConnecteAdmin: signal(false) };
    fauxExport = {
      telechargerFichierCode: vi.fn(),
      telechargerLotSnippets: vi.fn(),
    };

    await TestBed.configureTestingModule({
      imports: [PageAccueilHub],
      providers: [
        provideRouter([]),
        { provide: ServiceStockageSnippets, useValue: fauxStockage },
        { provide: ServiceAuth, useValue: fauxAuth },
        { provide: ServiceExport, useValue: fauxExport },
      ],
    }).compileComponents();
  });

  it('affiche 6 cartes squelettes pendant le chargement initial', () => {
    const fixture = TestBed.createComponent(PageAccueilHub);
    (fauxStockage['chargementSnippets'] as ReturnType<typeof signal<boolean>>).set(true);
    fixture.detectChanges();

    const squelettes = fixture.nativeElement.querySelectorAll('.skeleton-card');
    expect(squelettes.length).toBe(6);
  });

  it('attend 300ms avant de filtrer, calcule best_match et gère les recherches vides', async () => {
    vi.useFakeTimers();
    try {
      const fixture = TestBed.createComponent(PageAccueilHub);
      fixture.detectChanges();

      fixture.componentInstance.surSaisieRechercheChangee('termes', 'algorithm');
      expect(fixture.componentInstance.requeteRecherche()).toBe('');

      await vi.advanceTimersByTimeAsync(310);
      fixture.detectChanges();

      expect(fixture.componentInstance.snippetsFiltres().length).toBe(1);
      expect(fixture.componentInstance.snippetsFiltres()[0].id).toBe('cpp_1');

      fixture.componentInstance.surSaisieRechercheChangee('termes', 'mot_introuvable_xyz');
      await vi.advanceTimersByTimeAsync(310);
      fixture.detectChanges();

      expect(fixture.componentInstance.snippetsFiltres().length).toBe(0);
      expect(fixture.nativeElement.querySelector('.empty-box')?.textContent).toContain(
        'Aucun snippet trouvé'
      );
    } finally {
      vi.useRealTimers();
    }
  });

  it('bascule entre les 4 modes d’affichage y compris le tableau avec filtre regex', () => {
    const fixture = TestBed.createComponent(PageAccueilHub);
    fixture.detectChanges();

    fixture.componentInstance.changerModeAffichage('titles');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('.title-row').length).toBe(2);

    fixture.componentInstance.changerModeAffichage('titles_links');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('.title-link-row').length).toBe(2);

    fixture.componentInstance.changerModeAffichage('all');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.data-table')).toBeTruthy();

    fixture.componentInstance.utiliserRegex.set(true);
    fixture.componentInstance.filtreColTitre.set('^Vector');
    fixture.detectChanges();
    expect(fixture.componentInstance.snippetsFiltres().length).toBe(1);
  });

  it('ouvre le dialogue de confirmation pour la suppression Admin', async () => {
    fauxAuth.estConnecteAdmin.set(true);
    const fixture = TestBed.createComponent(PageAccueilHub);
    fixture.detectChanges();

    fixture.componentInstance.demanderSuppressionSnippet(SNIPPETS_EXEMPLES[0]);
    fixture.detectChanges();

    const dialogue = fixture.nativeElement.querySelector('app-dialogue-confirmation');
    expect(dialogue).toBeTruthy();

    await fixture.componentInstance.confirmerSuppressionSnippet();
    expect(fauxStockage['supprimerSnippet']).toHaveBeenCalledWith(SNIPPETS_EXEMPLES[0]);
  });

  it('synchronise les deux barres de pagination et remonte en haut depuis le bas', async () => {
    const trenteSnippets: Snippet[] = Array.from({ length: 30 }, (_, i) => ({
      id: `cpp_${i + 1}`,
      category: 'cpp',
      legacyId: i + 1,
      title: `Snippet ${i + 1}`,
      description: 'int x = 1;',
      link: '',
      keywords: [],
      createdAt: new Date('2025-02-10T10:00:00Z'),
    }));
    (fauxStockage['snippetsActifs'] as ReturnType<typeof signal<Snippet[]>>).set(trenteSnippets);
    (fauxStockage['categorieActive'] as ReturnType<typeof signal<ResumeCategorie>>).set({
      id: 'cpp',
      name: 'cpp',
      libelle: 'C++',
      count: 30,
      updatedAt: null,
      indiceLangage: 'cpp',
    });

    const espionScroll = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});

    const fixture = TestBed.createComponent(PageAccueilHub);
    fixture.detectChanges();

    const barreHaut = fixture.nativeElement.querySelector('[data-testid="pagination-top"]') as HTMLElement;
    const barreBas = fixture.nativeElement.querySelector('[data-testid="pagination-bottom"]') as HTMLElement;
    expect(barreHaut).toBeTruthy();
    expect(barreBas).toBeTruthy();
    expect(barreHaut.textContent).toContain('Page 1 / 2');
    expect(barreBas.textContent).toContain('Page 1 / 2');

    (barreBas.querySelector('[data-testid="pager-next"]') as HTMLButtonElement).click();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(espionScroll).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
    expect(barreHaut.textContent).toContain('Page 2 / 2');
    expect(barreBas.textContent).toContain('Page 2 / 2');

    espionScroll.mockRestore();
  });
});
