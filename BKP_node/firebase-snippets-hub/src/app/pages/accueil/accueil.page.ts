/**
 * ============================================================================
 * FICHIER : src/app/pages/accueil/accueil.page.ts
 * ----------------------------------------------------------------------------
 * 1. Ce que fait ce fichier :
 *    C'est la page principale d'exploration des snippets (`/` et `/c/:category`).
 *    Elle gère :
 *    - Le chargement instantané de la page 1 + suivi du préchargement en fond.
 *    - La recherche intelligente (avec délai de 300ms) et le score `best_match`.
 *    - Les 4 modes d'affichage (`Titres`, `Titres & Code`, `Titres & Liens`,
 *      `Tableau complet` avec filtres par colonne et regex).
 *    - La pagination synchronisée en haut et en bas (avec retour en haut fluide).
 *    - L'export `.js`/`.txt` et les opérations Admin (Créer, Modifier, Supprimer).
 *
 * 2. Comment il se connecte au reste de l'application :
 *    Lit et écrit les données via `ServiceStockageSnippets`, vérifie le statut
 *    administrateur via `ServiceAuth`, exporte via `ServiceExport`, et utilise
 *    `ComposantBlocCode`, `ComposantBarrePagination`, `ComposantFenetreSnippet`
 *    et `ComposantDialogueConfirmation`.
 * ============================================================================
 */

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
import {
  ModeAffichage,
  SaisieSnippet,
  Snippet,
  SnippetAvecScore,
} from '../../modeles/snippet.modele';
import { ServiceStockageSnippets } from '../../services/service-stockage-snippets';
import { TAILLE_PAGE_INITIALE } from '../../services/service-cache-snippets';
import { ServiceAuth } from '../../services/service-auth';
import { FormatExport, ServiceExport } from '../../services/service-export';
import { ComposantBlocCode } from '../../composants/bloc-code/bloc-code.composant';
import {
  ComposantFenetreSnippet,
  ModeFenetreSnippet,
} from '../../composants/fenetre-snippet/fenetre-snippet.composant';
import { ComposantDialogueConfirmation } from '../../composants/dialogue-confirmation/dialogue-confirmation.composant';
import { ComposantBarrePagination } from '../../composants/barre-pagination/barre-pagination.composant';

const DELAI_RECHERCHE_MS = 300;

// Construit une fonction de filtre texte simple ou par expression régulière
function creerFiltreTexte(
  motif: string,
  utiliserRegex: boolean
): ((valeur: string) => boolean) | null {
  const textePropre = motif.trim();
  if (!textePropre) {
    return null;
  }

  if (utiliserRegex) {
    try {
      const expression = new RegExp(textePropre, 'i');
      return (valeur: string) => expression.test(valeur);
    } catch {
      // Si l'expression régulière est invalide, on bascule vers un filtre simple
      const texteMinuscule = textePropre.toLowerCase();
      return (valeur: string) => valeur.toLowerCase().includes(texteMinuscule);
    }
  }

  const texteMinuscule = textePropre.toLowerCase();
  return (valeur: string) => valeur.toLowerCase().includes(texteMinuscule);
}

// Découpe une chaîne de recherche en mots uniques en minuscules
function extraireMotsUniques(texteBrut: string): string[] {
  const morceaux = texteBrut.split(/[\s,;]+/);
  const motsUniques = new Set<string>();
  for (const mot of morceaux) {
    const motPropre = mot.trim().toLowerCase();
    if (motPropre.length > 0) {
      motsUniques.add(motPropre);
    }
  }
  return Array.from(motsUniques);
}

@Component({
  selector: 'app-accueil',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ComposantBlocCode,
    ComposantFenetreSnippet,
    ComposantDialogueConfirmation,
    ComposantBarrePagination,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './accueil.page.html',
  styleUrl: './accueil.page.css',
})
export class PageAccueilHub implements OnInit, OnDestroy {
  private readonly routeActuelle = inject(ActivatedRoute);
  private readonly routeur = inject(Router);
  readonly serviceStockage = inject(ServiceStockageSnippets);
  readonly serviceAuth = inject(ServiceAuth);
  private readonly serviceExport = inject(ServiceExport);

  private minuteurRecherche: ReturnType<typeof setTimeout> | null = null;
  private derniereCategorieRoute: string | null = null;

  // 6 cartes squelettes affichées pendant le chargement de la première page
  readonly cartesSquelettes = [1, 2, 3, 4, 5, 6];

  // Champs saisis en direct + valeurs validées après 300ms de pause
  readonly saisieMotCle = signal<string>('');
  readonly saisieRecherche = signal<string>('');
  readonly requeteMotCle = signal<string>('');
  readonly requeteRecherche = signal<string>('');
  readonly rechercheDistanteEnCours = signal<boolean>(false);

  // Paramètres d'affichage et limite maximale
  readonly modeAffichage = signal<ModeAffichage>('titles_descriptions');
  readonly limiteMaxResultats = signal<number>(0);

  // Filtres par colonne pour le mode "Tableau complet"
  readonly utiliserRegex = signal<boolean>(false);
  readonly filtreColTitre = signal<string>('');
  readonly filtreColDescription = signal<string>('');
  readonly filtreColLien = signal<string>('');
  readonly filtreColDate = signal<string>('');

  // État de la pagination
  readonly taillePage = signal<number>(TAILLE_PAGE_INITIALE);
  readonly pageActuelle = signal<number>(1);

  // État de la fenêtre modale (Voir / Créer / Modifier)
  readonly fenetreOuverte = signal<boolean>(false);
  readonly modeFenetre = signal<ModeFenetreSnippet>('voir');
  readonly snippetSelectionne = signal<Snippet | null>(null);
  readonly enregistrementEnCours = signal<boolean>(false);
  readonly messageNotification = signal<string | null>(null);

  // État de la fenêtre de confirmation de suppression
  readonly snippetASupprimer = signal<Snippet | null>(null);
  readonly suppressionEnCours = signal<boolean>(false);

  constructor() {
    // Étape 1 : Écouter les changements d'URL (/c/html, /c/php, etc.) sans boucle réactive
    this.routeActuelle.paramMap
      .pipe(takeUntilDestroyed())
      .subscribe((parametres) => {
        const categorieUrl = parametres.get('category');
        if (categorieUrl && categorieUrl !== this.derniereCategorieRoute) {
          this.derniereCategorieRoute = categorieUrl;
          this.pageActuelle.set(1);
          void this.serviceStockage.selectionnerCategorie(
            categorieUrl,
            false,
            this.taillePage()
          );
        }
      });
  }

  async ngOnInit(): Promise<void> {
    const categorieUrl = this.routeActuelle.snapshot.paramMap.get('category');
    if (categorieUrl) {
      // La souscription dans le constructeur a déjà lancé le chargement de cette catégorie
      void this.serviceStockage.chargerCategories();
      return;
    }

    // Si des catégories sont déjà connues en localStorage, charger immédiatement sans attendre
    const aCategoriesLocales = this.serviceStockage.categoriesPeuplees().length > 0;
    if (aCategoriesLocales) {
      void this.serviceStockage.chargerCategories();
      await this.serviceStockage.selectionnerCategorie(
        this.serviceStockage.choisirMeilleureCategorieParDefaut(),
        false,
        this.taillePage()
      );
    } else {
      await this.serviceStockage.chargerCategories();
      await this.serviceStockage.selectionnerCategorie(
        this.serviceStockage.choisirMeilleureCategorieParDefaut(),
        false,
        this.taillePage()
      );
    }
  }

  ngOnDestroy(): void {
    if (this.minuteurRecherche) {
      clearTimeout(this.minuteurRecherche);
      this.minuteurRecherche = null;
    }
  }

  // Indique si au moins un filtre ou terme de recherche est actif
  readonly filtresActifs = computed<boolean>(() => {
    return Boolean(
      this.requeteMotCle().trim() ||
        this.requeteRecherche().trim() ||
        this.filtreColTitre().trim() ||
        this.filtreColDescription().trim() ||
        this.filtreColLien().trim() ||
        this.filtreColDate().trim()
    );
  });

  // Calcule les résultats filtrés et triés par pertinence `best_match`
  readonly snippetsFiltres = computed<SnippetAvecScore[]>(() => {
    const tousLesSnippets = this.serviceStockage.snippetsActifs();
    const plafond = this.limiteMaxResultats();

    // Cas rapide : aucun filtre actif -> éviter de parcourir/copier des milliers d'objets
    if (!this.filtresActifs()) {
      const borne = plafond > 0 ? tousLesSnippets.slice(0, plafond) : tousLesSnippets;
      return borne.map((s) => ({ ...s, score: 0 }));
    }

    // Étape 1 : Préparer les mots de recherche saisis
    const rechercheCombinee = [
      this.requeteMotCle().trim(),
      this.requeteRecherche().trim(),
    ]
      .filter((t) => t.length > 0)
      .join(' ');
    const jetons = extraireMotsUniques(rechercheCombinee);

    // Étape 2 : Calculer le score `best_match` sur titre, description et mots-clés
    let resultatsScores: SnippetAvecScore[] = [];
    if (jetons.length === 0) {
      resultatsScores = tousLesSnippets.map((s) => ({ ...s, score: 0 }));
    } else {
      const phraseComplete = rechercheCombinee.toLowerCase();
      for (const item of tousLesSnippets) {
        const titreMin = item.title.toLowerCase();
        const descMin = item.description.toLowerCase();
        const motsMin = item.keywords.join(' ').toLowerCase();

        let score = 0;
        for (const jeton of jetons) {
          if (titreMin.includes(jeton)) score += 1;
          if (descMin.includes(jeton)) score += 1;
          if (motsMin.includes(jeton)) score += 1;
        }

        if (score >= 1) {
          if (jetons.length > 1 && titreMin.includes(phraseComplete)) {
            score += 1;
          }
          resultatsScores.push({ ...item, score });
        }
      }
      resultatsScores.sort((a, b) => b.score - a.score || a.legacyId - b.legacyId);
    }

    // Étape 3 : Appliquer les filtres par colonne du tableau complet
    const filtreTitre = creerFiltreTexte(this.filtreColTitre(), this.utiliserRegex());
    const filtreDesc = creerFiltreTexte(this.filtreColDescription(), this.utiliserRegex());
    const filtreLien = creerFiltreTexte(this.filtreColLien(), this.utiliserRegex());
    const filtreDate = creerFiltreTexte(this.filtreColDate(), this.utiliserRegex());

    if (filtreTitre || filtreDesc || filtreLien || filtreDate) {
      resultatsScores = resultatsScores.filter((item) => {
        if (filtreTitre && !filtreTitre(item.title)) return false;
        if (filtreDesc && !filtreDesc(item.description)) return false;
        if (filtreLien && !filtreLien(item.link)) return false;
        if (filtreDate && !filtreDate(item.createdAt.toISOString())) return false;
        return true;
      });
    }

    if (plafond > 0) {
      return resultatsScores.slice(0, plafond);
    }
    return resultatsScores;
  });

  // Nombre total d'éléments actuellement disponibles après filtrage en cache
  readonly totalFiltreEnCache = computed<number>(() => {
    if (!this.filtresActifs()) {
      const nbEnCache = this.serviceStockage.snippetsActifs().length;
      const plafond = this.limiteMaxResultats();
      if (plafond > 0) {
        return Math.min(nbEnCache, plafond);
      }
      return nbEnCache;
    }
    return this.snippetsFiltres().length;
  });

  // Nombre total connu (inclut le compteur global de la catégorie pendant le préchargement)
  readonly totalConnu = computed<number>(() => {
    if (this.filtresActifs()) {
      return this.snippetsFiltres().length;
    }
    const enCache = this.serviceStockage.snippetsActifs().length;
    const compteurCategorie = this.serviceStockage.categorieActive().count;
    const plafond = this.limiteMaxResultats();

    let totalBrut = enCache;
    if (!this.serviceStockage.categorieActiveComplete()) {
      totalBrut = Math.max(enCache, compteurCategorie);
    }

    if (plafond > 0) {
      return Math.min(totalBrut, plafond);
    }
    return totalBrut;
  });

  readonly totalPages = computed<number>(() => {
    return Math.max(1, Math.ceil(this.totalConnu() / this.taillePage()));
  });

  readonly pageSecurisee = computed<number>(() => {
    const page = this.pageActuelle();
    const maxPages = this.totalPages();
    return Math.min(Math.max(1, page), maxPages);
  });

  // Extrait uniquement les N éléments visibles de la page courante (O(taillePage))
  readonly snippetsPageCourante = computed<SnippetAvecScore[]>(() => {
    const page = this.pageSecurisee();
    const taille = this.taillePage();
    const debut = (page - 1) * taille;

    if (!this.filtresActifs()) {
      const tous = this.serviceStockage.snippetsActifs();
      const plafond = this.limiteMaxResultats();
      const borne = plafond > 0 ? tous.slice(0, plafond) : tous;
      return borne.slice(debut, debut + taille).map((s) => ({ ...s, score: 0 }));
    }

    return this.snippetsFiltres().slice(debut, debut + taille);
  });

  readonly elementDebutPage = computed<number>(() => {
    if (this.snippetsPageCourante().length === 0) {
      return 0;
    }
    return (this.pageSecurisee() - 1) * this.taillePage() + 1;
  });

  readonly elementFinPage = computed<number>(() => {
    const nbVisibles = this.snippetsPageCourante().length;
    if (nbVisibles === 0) {
      return 0;
    }
    return (this.pageSecurisee() - 1) * this.taillePage() + nbVisibles;
  });

  // Déclenché à chaque frappe : attend 300ms avant de lancer la recherche
  surSaisieRechercheChangee(typeChamp: 'motCle' | 'termes', valeur: string): void {
    if (typeChamp === 'motCle') {
      this.saisieMotCle.set(valeur);
    } else {
      this.saisieRecherche.set(valeur);
    }

    if (this.minuteurRecherche) {
      clearTimeout(this.minuteurRecherche);
    }

    this.minuteurRecherche = setTimeout(() => {
      this.appliquerRecherche();
    }, DELAI_RECHERCHE_MS);
  }

  lancerRechercheMaintenant(): void {
    if (this.minuteurRecherche) {
      clearTimeout(this.minuteurRecherche);
      this.minuteurRecherche = null;
    }
    this.appliquerRecherche();
  }

  private appliquerRecherche(): void {
    this.requeteMotCle.set(this.saisieMotCle());
    this.requeteRecherche.set(this.saisieRecherche());
    this.pageActuelle.set(1);

    const texteComplet = [
      this.saisieMotCle().trim(),
      this.saisieRecherche().trim(),
    ]
      .filter((t) => t.length > 0)
      .join(' ');
    const jetons = extraireMotsUniques(texteComplet);

    // Si le cache est encore partiel, compléter par une requête Firestore légère
    if (jetons.length > 0 && !this.serviceStockage.categorieActiveComplete()) {
      this.rechercheDistanteEnCours.set(true);
      void this.serviceStockage
        .rechercherSurFirestoreSiPartiel(jetons)
        .finally(() => {
          this.rechercheDistanteEnCours.set(false);
        });
    }
  }

  reinitialiserPage(): void {
    this.pageActuelle.set(1);
  }

  effacerFiltres(): void {
    if (this.minuteurRecherche) {
      clearTimeout(this.minuteurRecherche);
      this.minuteurRecherche = null;
    }
    this.saisieMotCle.set('');
    this.saisieRecherche.set('');
    this.requeteMotCle.set('');
    this.requeteRecherche.set('');
    this.filtreColTitre.set('');
    this.filtreColDescription.set('');
    this.filtreColLien.set('');
    this.filtreColDate.set('');
    this.pageActuelle.set(1);
  }

  changerModeAffichage(mode: ModeAffichage): void {
    this.modeAffichage.set(mode);
  }

  // Change de page (et remonte doucement en haut si cliqué depuis la barre du bas)
  async allerPage(numeroPage: number, remonterEnHaut = false): Promise<void> {
    const pageBornee = Math.min(Math.max(1, numeroPage), this.totalPages());
    this.pageActuelle.set(pageBornee);

    if (
      remonterEnHaut &&
      typeof window !== 'undefined' &&
      typeof window.scrollTo === 'function'
    ) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Si la page demandée n'est pas encore préchargée en fond, aller la chercher
    if (!this.filtresActifs()) {
      const elementsNecessaires = pageBornee * this.taillePage();
      const dejaEnCache = this.serviceStockage.snippetsActifs().length;
      if (
        elementsNecessaires > dejaEnCache &&
        !this.serviceStockage.categorieActiveComplete()
      ) {
        await this.serviceStockage.chargerJusquaPage(elementsNecessaires);
      }
    }
  }

  allerDernierePageEnCache(remonterEnHaut = false): void {
    const pagesEnCache = Math.max(
      1,
      Math.ceil(this.totalFiltreEnCache() / this.taillePage())
    );
    const cible = this.serviceStockage.categorieActiveComplete()
      ? this.totalPages()
      : pagesEnCache;
    void this.allerPage(cible, remonterEnHaut);
  }

  ouvrirCategorie(idCategorie: string): void {
    void this.routeur.navigate(['/c', idCategorie]);
  }

  actualiserCategorieActive(): void {
    void this.serviceStockage.selectionnerCategorie(
      this.serviceStockage.idCategorieActive(),
      true,
      this.taillePage()
    );
  }

  ouvrirFenetreLecture(snippet: Snippet): void {
    this.snippetSelectionne.set(snippet);
    this.modeFenetre.set('voir');
    this.fenetreOuverte.set(true);
  }

  ouvrirFenetreCreation(): void {
    this.snippetSelectionne.set(null);
    this.modeFenetre.set('creer');
    this.fenetreOuverte.set(true);
  }

  ouvrirFenetreEdition(snippet: Snippet): void {
    this.snippetSelectionne.set(snippet);
    this.modeFenetre.set('modifier');
    this.fenetreOuverte.set(true);
  }

  fermerFenetre(): void {
    this.fenetreOuverte.set(false);
    this.snippetSelectionne.set(null);
  }

  async enregistrerSnippet(saisie: SaisieSnippet): Promise<void> {
    this.enregistrementEnCours.set(true);
    this.messageNotification.set(null);
    try {
      if (this.modeFenetre() === 'creer') {
        await this.serviceStockage.creerSnippet(saisie);
        this.afficherNotification(`Snippet créé dans "${saisie.category}".`);
      } else {
        const existant = this.snippetSelectionne();
        if (existant) {
          await this.serviceStockage.modifierSnippet(existant, saisie);
          this.afficherNotification(`Snippet "${saisie.title}" mis à jour.`);
        }
      }
      this.fermerFenetre();
    } catch (erreur) {
      const msg = erreur instanceof Error ? erreur.message : String(erreur);
      this.afficherNotification(`Erreur lors de l'enregistrement : ${msg}`);
    } finally {
      this.enregistrementEnCours.set(false);
    }
  }

  demanderSuppressionSnippet(snippet: Snippet): void {
    this.snippetASupprimer.set(snippet);
  }

  annulerSuppressionSnippet(): void {
    this.snippetASupprimer.set(null);
  }

  async confirmerSuppressionSnippet(): Promise<void> {
    const cible = this.snippetASupprimer();
    if (!cible) {
      return;
    }

    this.suppressionEnCours.set(true);
    try {
      await this.serviceStockage.supprimerSnippet(cible);
      this.snippetASupprimer.set(null);
      this.afficherNotification(`Snippet "${cible.title}" supprimé.`);
    } catch (erreur) {
      const msg = erreur instanceof Error ? erreur.message : String(erreur);
      this.afficherNotification(`Erreur lors de la suppression : ${msg}`);
    } finally {
      this.suppressionEnCours.set(false);
    }
  }

  telechargerUnSnippet(snippet: Snippet, format: FormatExport): void {
    this.serviceExport.telechargerFichierCode(snippet, format);
  }

  telechargerLot(format: FormatExport): void {
    this.serviceExport.telechargerLotSnippets(
      this.snippetsFiltres(),
      this.serviceStockage.idCategorieActive(),
      format
    );
  }

  private afficherNotification(texte: string): void {
    this.messageNotification.set(texte);
    setTimeout(() => {
      if (this.messageNotification() === texte) {
        this.messageNotification.set(null);
      }
    }, 3500);
  }
}
