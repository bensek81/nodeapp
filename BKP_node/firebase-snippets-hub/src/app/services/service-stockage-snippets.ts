/**
 * ============================================================================
 * FICHIER : src/app/services/service-stockage-snippets.ts
 * ----------------------------------------------------------------------------
 * 1. Ce que fait ce fichier :
 *    Centralise les opérations métier sur les snippets, les résumés de
 *    catégories et les liens de référence :
 *    - Lecture des 15 compteurs `categories` (avec sauvegarde `localStorage`).
 *    - Création, modification et suppression (CRUD) via transactions Firestore
 *      qui mettent automatiquement à jour les compteurs.
 *    - Délégation du cache et du préchargement à `ServiceCacheSnippets`.
 *
 * 2. Comment il se connecte au reste de l'application :
 *    C'est le point d'accès principal injecté dans `ApplicationPrincipale`,
 *    `PageAccueilHub` et `PageLiens`.
 * ============================================================================
 */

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
  CATEGORIES_HERITEES,
  LienSauvegarde,
  ResumeCategorie,
  SaisieLien,
  SaisieSnippet,
  Snippet,
  devinerIndiceLangage,
  normaliserSlugCategorie,
} from '../modeles/snippet.modele';
import {
  ServiceCacheSnippets,
  SourceCache,
  TAILLE_PAGE_INITIALE,
  convertirDateSure,
} from './service-cache-snippets';

const CLE_CACHE_CATEGORIES = 'fsh_categories_cache_v1';

@Injectable({ providedIn: 'root' })
export class ServiceStockageSnippets {
  private readonly bddFirestore = inject(Firestore);
  readonly serviceCache = inject(ServiceCacheSnippets);

  private readonly categoriesDejaChargees = signal<boolean>(false);
  private readonly liensDejaCharges = signal<boolean>(false);

  // Signaux d'état principaux
  readonly listeCategories = signal<ResumeCategorie[]>(this.lireCategoriesLocales());
  readonly idCategorieActive = signal<string>('cpp');
  readonly chargementCategories = signal<boolean>(false);
  readonly chargementLiens = signal<boolean>(false);
  readonly messageErreur = signal<string | null>(null);
  readonly listeLiens = signal<LienSauvegarde[]>([]);

  constructor() {
    // Fournir au service de cache le nombre total attendu pour chaque catégorie
    this.serviceCache.definirFonctionTotalAttendu((idCat) => {
      const cat = this.listeCategories().find((c) => c.id === idCat);
      return cat ? cat.count : 0;
    });
  }

  // Signaux dérivés directement reliés à `ServiceCacheSnippets`
  readonly chargementSnippets = computed<boolean>(() =>
    this.serviceCache.chargementInitialEnCours()
  );
  readonly chargementPagination = computed<boolean>(() =>
    this.serviceCache.chargementPageEnCours()
  );
  readonly dureeChargementMs = computed<number | null>(() =>
    this.serviceCache.dureeDernierChargementMs()
  );

  // Catégorie actuellement sélectionnée avec son libellé et sa coloration
  readonly categorieActive = computed<ResumeCategorie>(() => {
    const id = this.idCategorieActive();
    const trouvee = this.listeCategories().find((c) => c.id === id);
    if (trouvee) {
      return trouvee;
    }
    return {
      id,
      name: id,
      libelle: id.toUpperCase(),
      count: 0,
      updatedAt: null,
      indiceLangage: 'plaintext',
    };
  });

  // Liste des snippets déjà chargés en mémoire pour la catégorie active
  readonly snippetsActifs = computed<Snippet[]>(() => {
    const etat = this.serviceCache.obtenirEtatCategorie(this.idCategorieActive());
    return etat ? etat.listeSnippets : [];
  });

  readonly categorieActiveEnCache = computed<boolean>(() => {
    return this.serviceCache.obtenirEtatCategorie(this.idCategorieActive()) !== undefined;
  });

  readonly categorieActiveComplete = computed<boolean>(() => {
    return this.serviceCache.estCompletementEnCache(this.idCategorieActive());
  });

  readonly chargementArrierePlanActif = computed<boolean>(() => {
    return this.serviceCache.estEnCoursDeChargementArrierePlan(this.idCategorieActive());
  });

  readonly chargementArrierePlanEnPause = computed<boolean>(() => {
    return this.serviceCache.estEnPause(this.idCategorieActive());
  });

  readonly sourceCacheActive = computed<SourceCache | null>(() => {
    const etat = this.serviceCache.obtenirEtatCategorie(this.idCategorieActive());
    return etat ? etat.source : null;
  });

  readonly totalTousSnippets = computed<number>(() =>
    this.listeCategories().reduce((somme, c) => somme + c.count, 0)
  );

  readonly nombreCategoriesEnCache = computed<number>(() =>
    this.serviceCache.nombreCategoriesEnCache()
  );

  readonly categoriesPeuplees = computed<ResumeCategorie[]>(() =>
    this.listeCategories().filter((c) => c.count > 0)
  );

  obtenirNombreEnCache(idCategorie: string): number {
    return this.serviceCache.obtenirNombreEnCache(idCategorie);
  }

  estCategorieComplete(idCategorie: string): boolean {
    return this.serviceCache.estCompletementEnCache(idCategorie);
  }

  // Charge les 15 résumés depuis la collection Firestore `categories`
  async chargerCategories(forcer = false): Promise<void> {
    if ((this.categoriesDejaChargees() || this.chargementCategories()) && !forcer) {
      return;
    }
    this.chargementCategories.set(true);

    try {
      const snap = await getDocs(collection(this.bddFirestore, 'categories'));
      const carteDistante = new Map<
        string,
        { name: string; count: number; updatedAt: Date | null }
      >();

      for (const docSnap of snap.docs) {
        const donnees = docSnap.data();
        const compteurBrut = Number(donnees['count'] ?? 0);
        const nomBrut = String(donnees['name'] ?? docSnap.id).trim();
        carteDistante.set(docSnap.id, {
          name: nomBrut || docSnap.id,
          count: Number.isFinite(compteurBrut) ? compteurBrut : 0,
          updatedAt: donnees['updatedAt'] ? convertirDateSure(donnees['updatedAt']) : null,
        });
      }

      // Étape 1 : Construire les 15 catégories héritées avec leurs compteurs à jour
      const fusionnees: ResumeCategorie[] = CATEGORIES_HERITEES.map((meta) => {
        const infoDistante = carteDistante.get(meta.id);
        return {
          id: meta.id,
          name: meta.id,
          libelle: meta.libelle,
          count: infoDistante ? infoDistante.count : 0,
          updatedAt: infoDistante ? infoDistante.updatedAt : null,
          indiceLangage: meta.indiceLangage,
        };
      });

      // Étape 2 : Ajouter les nouvelles catégories créées dynamiquement dans Firestore
      for (const [id, infoDistante] of carteDistante.entries()) {
        const existeDeja = CATEGORIES_HERITEES.some((c) => c.id === id);
        if (!existeDeja) {
          fusionnees.push({
            id,
            name: infoDistante.name,
            libelle: infoDistante.name || id,
            count: infoDistante.count,
            updatedAt: infoDistante.updatedAt,
            indiceLangage: devinerIndiceLangage(id),
          });
        }
      }

      this.listeCategories.set(fusionnees);
      this.categoriesDejaChargees.set(true);
      this.sauvegarderCategoriesLocales(fusionnees);
    } catch (erreur) {
      this.messageErreur.set(this.formaterErreur('Erreur chargement catégories', erreur));
    } finally {
      this.chargementCategories.set(false);
    }
  }

  // Choisit automatiquement la première catégorie qui contient des snippets
  choisirMeilleureCategorieParDefaut(): string {
    const courante = this.listeCategories().find((c) => c.id === this.idCategorieActive());
    if (courante && courante.count > 0) {
      return courante.id;
    }
    const premierePeuplee = this.listeCategories().find((c) => c.count > 0);
    if (premierePeuplee) {
      return premierePeuplee.id;
    }
    return this.idCategorieActive();
  }

  // Sélectionne une catégorie et lance le chargement en deux étapes
  async selectionnerCategorie(
    idCategorie: string,
    forcerServeur = false,
    taillePage = TAILLE_PAGE_INITIALE
  ): Promise<void> {
    this.idCategorieActive.set(idCategorie);
    this.messageErreur.set(null);
    await this.serviceCache.chargerPremierePage(idCategorie, taillePage, forcerServeur);

    const erreur = this.serviceCache.derniereErreur();
    if (erreur) {
      this.messageErreur.set(erreur);
    }
  }

  async chargerJusquaPage(nombreVoulu: number): Promise<void> {
    await this.serviceCache.chargerJusquaPage(this.idCategorieActive(), nombreVoulu);
  }

  async rechercherSurFirestoreSiPartiel(motsCles: string[]): Promise<Snippet[]> {
    return this.serviceCache.rechercherSurFirestoreSiPartiel(
      this.idCategorieActive(),
      motsCles
    );
  }

  mettreEnPauseChargement(): void {
    this.serviceCache.mettreEnPauseChargement(this.idCategorieActive());
  }

  reprendreChargement(): void {
    this.serviceCache.reprendreChargement(this.idCategorieActive());
  }

  // Crée un nouveau snippet et crée/incrémente le compteur de sa catégorie dans Firestore
  async creerSnippet(saisie: SaisieSnippet): Promise<Snippet> {
    // Étape 1 : Normaliser le slug de catégorie et préparer son libellé affiché
    const categorie = normaliserSlugCategorie(saisie.category) || saisie.category.trim().toLowerCase();
    const nomAffiche = (saisie.categoryDisplayName || categorie).trim().slice(0, 40) || categorie;
    const docRef = doc(collection(this.bddFirestore, 'snippets'));
    const maintenant = Timestamp.now();

    const etatExistant = this.serviceCache.obtenirEtatCategorie(categorie);
    let maxIdHerite = 0;
    if (etatExistant) {
      for (const item of etatExistant.listeSnippets) {
        if (item.legacyId > maxIdHerite) {
          maxIdHerite = item.legacyId;
        }
      }
    }
    const nouveauLegacyId = maxIdHerite + 1;

    // Attention : les noms de champs Firestore restent en anglais pour la compatibilité BDD
    const donneesFirestore = {
      category: categorie,
      legacyId: nouveauLegacyId,
      title: saisie.title.trim(),
      description: saisie.description,
      link: saisie.link.trim(),
      keywords: saisie.keywords,
      createdAt: maintenant,
    };

    // Étape 2 : Lire d'abord la catégorie dans la transaction avant d'écrire
    const catRef = doc(this.bddFirestore, 'categories', categorie);
    await runTransaction(this.bddFirestore, async (transaction) => {
      const catSnap = await transaction.get(catRef);
      transaction.set(docRef, donneesFirestore);

      if (!catSnap.exists()) {
        // Nouvelle catégorie : création du document avec count = 1 et le nom saisi
        transaction.set(catRef, {
          name: nomAffiche,
          count: 1,
          updatedAt: serverTimestamp(),
        });
      } else {
        // Catégorie existante : on conserve son `name` et on incrémente `count`
        const nomExistant = String(catSnap.data()?.['name'] ?? nomAffiche).trim() || categorie;
        transaction.set(
          catRef,
          {
            name: nomExistant,
            count: increment(1),
            updatedAt: serverTimestamp(),
          },
          { merge: true }
        );
      }
    });

    // Étape 3 : Mettre à jour le cache mémoire et la barre latérale sans recharger la page
    const snippetCree: Snippet = {
      id: docRef.id,
      category: categorie,
      legacyId: nouveauLegacyId,
      title: donneesFirestore.title,
      description: donneesFirestore.description,
      link: donneesFirestore.link,
      keywords: donneesFirestore.keywords,
      createdAt: maintenant.toDate(),
    };

    this.serviceCache.ajouterSnippetEnTete(snippetCree);
    this.ajusterOuCreerCategorieLocale(categorie, nomAffiche, 1, false);
    return snippetCree;
  }

  // Met à jour un snippet existant (et ajuste ou crée les catégories si elle change)
  async modifierSnippet(snippet: Snippet, saisie: SaisieSnippet): Promise<Snippet> {
    const ancienneCat = snippet.category;
    const nouvelleCat =
      normaliserSlugCategorie(saisie.category) || saisie.category.trim().toLowerCase();
    const nomAffiche =
      (saisie.categoryDisplayName || nouvelleCat).trim().slice(0, 40) || nouvelleCat;
    const snippetRef = doc(this.bddFirestore, 'snippets', snippet.id);

    const champsModifies = {
      category: nouvelleCat,
      title: saisie.title.trim(),
      description: saisie.description,
      link: saisie.link.trim(),
      keywords: saisie.keywords,
    };

    if (ancienneCat === nouvelleCat) {
      await updateDoc(snippetRef, champsModifies);
    } else {
      const ancienneCatRef = doc(this.bddFirestore, 'categories', ancienneCat);
      const nouvelleCatRef = doc(this.bddFirestore, 'categories', nouvelleCat);

      await runTransaction(this.bddFirestore, async (transaction) => {
        // Étape 1 : Toutes les lectures avant les écritures (règle Firestore Transaction)
        const [ancienSnap, nouveauSnap] = await Promise.all([
          transaction.get(ancienneCatRef),
          transaction.get(nouvelleCatRef),
        ]);

        // Étape 2 : Mettre à jour le snippet puis ajuster les deux compteurs de catégories
        transaction.update(snippetRef, champsModifies);

        const ancienCompte = Math.max(0, Number(ancienSnap.data()?.['count'] ?? 1) - 1);
        const ancienNom = String(ancienSnap.data()?.['name'] ?? ancienneCat).trim() || ancienneCat;
        transaction.set(
          ancienneCatRef,
          { name: ancienNom, count: ancienCompte, updatedAt: serverTimestamp() },
          { merge: true }
        );

        if (!nouveauSnap.exists()) {
          transaction.set(nouvelleCatRef, {
            name: nomAffiche,
            count: 1,
            updatedAt: serverTimestamp(),
          });
        } else {
          const nomExistant =
            String(nouveauSnap.data()?.['name'] ?? nomAffiche).trim() || nouvelleCat;
          transaction.set(
            nouvelleCatRef,
            { name: nomExistant, count: increment(1), updatedAt: serverTimestamp() },
            { merge: true }
          );
        }
      });
    }

    const snippetMisAJour: Snippet = {
      ...snippet,
      ...champsModifies,
    };

    if (ancienneCat === nouvelleCat) {
      this.serviceCache.remplacerSnippetDansCache(snippetMisAJour);
    } else {
      this.serviceCache.supprimerSnippetDuCache(ancienneCat, snippet.id);
      this.serviceCache.ajouterSnippetEnTete(snippetMisAJour);
      this.ajusterOuCreerCategorieLocale(ancienneCat, ancienneCat, -1, false);
      this.ajusterOuCreerCategorieLocale(nouvelleCat, nomAffiche, 1, false);
    }
    return snippetMisAJour;
  }

  // Supprime un snippet de Firestore, du cache et décrémente le compteur de catégorie
  async supprimerSnippet(snippet: Snippet): Promise<void> {
    const snippetRef = doc(this.bddFirestore, 'snippets', snippet.id);
    const catRef = doc(this.bddFirestore, 'categories', snippet.category);

    await runTransaction(this.bddFirestore, async (transaction) => {
      transaction.delete(snippetRef);
      transaction.set(
        catRef,
        {
          name: snippet.category,
          count: increment(-1),
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );
    });

    this.serviceCache.supprimerSnippetDuCache(snippet.category, snippet.id);
    this.ajusterOuCreerCategorieLocale(snippet.category, snippet.category, -1, false);
  }

  // Charge la liste des liens depuis la collection Firestore `links`
  async chargerLiens(forcer = false): Promise<void> {
    if (this.liensDejaCharges() && !forcer) {
      return;
    }
    this.chargementLiens.set(true);

    try {
      const requete = query(
        collection(this.bddFirestore, 'links'),
        orderBy('createdAt', 'desc')
      );
      const snap = await getDocs(requete);
      const liens: LienSauvegarde[] = snap.docs.map((docSnap) => {
        const d = docSnap.data();
        return {
          id: docSnap.id,
          title: String(d['title'] ?? ''),
          url: String(d['url'] ?? ''),
          description: String(d['description'] ?? ''),
          category: String(d['category'] ?? 'general'),
          createdAt: convertirDateSure(d['createdAt']),
        };
      });
      this.listeLiens.set(liens);
      this.liensDejaCharges.set(true);
    } catch (erreur) {
      this.messageErreur.set(this.formaterErreur('Erreur chargement liens', erreur));
    } finally {
      this.chargementLiens.set(false);
    }
  }

  // Ajoute un lien dans Firestore `links` puis met à jour le Signal local
  async creerLien(saisie: SaisieLien): Promise<LienSauvegarde> {
    const maintenant = Timestamp.now();
    const donneesFirestore = {
      title: saisie.title.trim(),
      url: saisie.url.trim(),
      description: saisie.description.trim(),
      category: saisie.category.trim().toLowerCase() || 'general',
      createdAt: maintenant,
    };

    const docRef = await addDoc(collection(this.bddFirestore, 'links'), donneesFirestore);
    const lienCree: LienSauvegarde = {
      id: docRef.id,
      ...donneesFirestore,
      createdAt: maintenant.toDate(),
    };
    this.listeLiens.update((liste) => [lienCree, ...liste]);
    return lienCree;
  }

  // Supprime un lien de Firestore `links` et du Signal local
  async supprimerLien(idLien: string): Promise<void> {
    await deleteDoc(doc(this.bddFirestore, 'links', idLien));
    this.listeLiens.update((liste) => liste.filter((l) => l.id !== idLien));
  }

  // Met à jour manuellement le résumé d'une catégorie si nécessaire
  async enregistrerResumeCategorie(idCategorie: string, compteur: number): Promise<void> {
    await setDoc(
      doc(this.bddFirestore, 'categories', idCategorie),
      { name: idCategorie, count: compteur, updatedAt: serverTimestamp() },
      { merge: true }
    );
    this.ajusterOuCreerCategorieLocale(idCategorie, idCategorie, compteur, true);
  }

  // Met à jour le compteur d'une catégorie existante ou ajoute une nouvelle catégorie dans la barre latérale
  private ajusterOuCreerCategorieLocale(
    idCategorie: string,
    nomAffiche: string,
    valeur: number,
    estValeurAbsolue: boolean
  ): void {
    this.listeCategories.update((liste) => {
      const existeDeja = liste.some((cat) => cat.id === idCategorie);
      let miseAJour: ResumeCategorie[];

      if (existeDeja) {
        miseAJour = liste.map((cat) => {
          if (cat.id !== idCategorie) {
            return cat;
          }
          const nouveauTotal = estValeurAbsolue
            ? valeur
            : Math.max(0, cat.count + valeur);
          return { ...cat, count: nouveauTotal, updatedAt: new Date() };
        });
      } else {
        // Ajouter immédiatement la nouvelle catégorie dans la liste latérale et le <select>
        const nouvelleCategorie: ResumeCategorie = {
          id: idCategorie,
          name: nomAffiche,
          libelle: nomAffiche,
          count: Math.max(0, valeur),
          updatedAt: new Date(),
          indiceLangage: devinerIndiceLangage(idCategorie),
        };
        miseAJour = [...liste, nouvelleCategorie];
      }

      this.sauvegarderCategoriesLocales(miseAJour);
      return miseAJour;
    });
  }

  private lireCategoriesLocales(): ResumeCategorie[] {
    if (typeof localStorage !== 'undefined') {
      try {
        const brut = localStorage.getItem(CLE_CACHE_CATEGORIES);
        if (brut) {
          const tableau = JSON.parse(brut) as Array<{
            id: string;
            name: string;
            libelle?: string;
            label?: string;
            count: number;
            updatedAt: string | null;
            indiceLangage?: string;
            languageHint?: string;
          }>;
          if (Array.isArray(tableau) && tableau.length > 0) {
            return tableau.map((c) => ({
              id: c.id,
              name: c.name,
              libelle: c.libelle || c.label || c.id.toUpperCase(),
              count: Number(c.count ?? 0),
              updatedAt: c.updatedAt ? new Date(c.updatedAt) : null,
              indiceLangage: c.indiceLangage || c.languageHint || 'plaintext',
            }));
          }
        }
      } catch {
        // Ignorer un cache corrompu
      }
    }

    return CATEGORIES_HERITEES.map((c) => ({
      id: c.id,
      name: c.id,
      libelle: c.libelle,
      count: 0,
      updatedAt: null,
      indiceLangage: c.indiceLangage,
    }));
  }

  private sauvegarderCategoriesLocales(categories: ResumeCategorie[]): void {
    if (typeof localStorage === 'undefined') {
      return;
    }
    try {
      localStorage.setItem(CLE_CACHE_CATEGORIES, JSON.stringify(categories));
    } catch {
      // Ignorer si le stockage local est plein
    }
  }

  private formaterErreur(prefixe: string, erreur: unknown): string {
    const message = erreur instanceof Error ? erreur.message : String(erreur);
    return `${prefixe} : ${message}`;
  }
}
