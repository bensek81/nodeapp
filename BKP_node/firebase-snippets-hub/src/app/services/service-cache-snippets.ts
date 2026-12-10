/**
 * ============================================================================
 * FICHIER : src/app/services/service-cache-snippets.ts
 * ----------------------------------------------------------------------------
 * 1. Ce que fait ce fichier :
 *    Gère le chargement en deux étapes et la mise en cache mémoire des
 *    snippets pour chaque catégorie :
 *    - Étape 1 (instantanée < 150ms) : charge uniquement la première page
 *      (`limit(25)` trié par `legacyId`) depuis IndexedDB ou Firestore.
 *    - Étape 2 (silencieuse) : précharge le reste des documents par petits
 *      paquets de 250 avec une pause de 150ms + `requestIdleCallback` afin de
 *      ne jamais bloquer le navigateur (notamment Firefox sur `/c/html`).
 *
 * 2. Comment il se connecte au reste de l'application :
 *    Injecté dans `ServiceStockageSnippets` qui expose ses Signals réactifs à
 *    `PageAccueilHub` et à la barre latérale de `ApplicationPrincipale`.
 * ============================================================================
 */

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
import { Snippet } from '../modeles/snippet.modele';

export const TAILLE_PAGE_INITIALE = 25;
export const TAILLE_LOT_ARRIERE_PLAN = 250;
export const DELAI_PAUSE_ARRIERE_PLAN_MS = 150;
export const PLAFOND_LECTURES_SESSION = 18000;

export type SourceCache = 'memoire' | 'indexeddb' | 'serveur';

// État complet du cache pour une catégorie donnée
export interface EtatCacheCategorie {
  listeSnippets: Snippet[];
  idsConnus: Set<string>;
  dernierDocument: QueryDocumentSnapshot<DocumentData> | null;
  estComplet: boolean;
  chargementArrierePlan: boolean;
  enPause: boolean;
  source: SourceCache;
}

// Convertit proprement un champ date Firestore ou texte en objet Date JS
export function convertirDateSure(valeur: unknown): Date {
  if (valeur instanceof Timestamp) {
    return valeur.toDate();
  }
  if (valeur && typeof (valeur as { toDate?: () => Date }).toDate === 'function') {
    return (valeur as { toDate: () => Date }).toDate();
  }
  if (valeur instanceof Date) {
    return valeur;
  }
  if (typeof valeur === 'string' || typeof valeur === 'number') {
    const dateParsee = new Date(valeur);
    if (!Number.isNaN(dateParsee.getTime())) {
      return dateParsee;
    }
  }
  return new Date();
}

// Transforme un document brut Firestore en objet `Snippet` typé
export function convertirDocumentEnSnippet(
  docSnap: QueryDocumentSnapshot<DocumentData>,
  categorieSecours: string
): Snippet {
  const donnees = docSnap.data();
  const motsBruts = Array.isArray(donnees['keywords'])
    ? donnees['keywords'].map((k) => String(k))
    : [];

  return {
    id: docSnap.id,
    category: String(donnees['category'] ?? categorieSecours),
    legacyId: Number(donnees['legacyId'] ?? 0),
    title: String(donnees['title'] ?? ''),
    description: String(donnees['description'] ?? ''),
    link: String(donnees['link'] ?? ''),
    keywords: motsBruts,
    createdAt: convertirDateSure(donnees['createdAt']),
  };
}

// Rend la main au navigateur pendant `delaiMs` puis attend un créneau inactif
function attendreMomentInactif(delaiMs: number): Promise<void> {
  return new Promise((resoudre) => {
    setTimeout(() => {
      const fenetre = typeof window !== 'undefined' ? window : undefined;
      const fonctionIdle = fenetre
        ? (
            fenetre as unknown as {
              requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
            }
          ).requestIdleCallback
        : undefined;

      if (typeof fonctionIdle === 'function') {
        fonctionIdle(() => resoudre(), { timeout: 250 });
      } else {
        resoudre();
      }
    }, delaiMs);
  });
}

@Injectable({ providedIn: 'root' })
export class ServiceCacheSnippets {
  private readonly bddFirestore = inject(Firestore);

  // Carte mémoire : nom de catégorie -> état et snippets chargés
  private readonly carteCaches = signal<ReadonlyMap<string, EtatCacheCategorie>>(new Map());
  private readonly lecturesSession = signal<number>(0);
  private readonly plafondAtteint = signal<boolean>(false);

  // Jeton incrémenté à chaque changement de catégorie pour annuler l'ancien chargement
  private jetonActif = 0;
  private categorieEnCours = '';
  private obtenirTotalAttendu: (idCategorie: string) => number = () => 0;

  // Signaux publics suivis par l'interface utilisateur
  readonly chargementInitialEnCours = signal<boolean>(false);
  readonly chargementPageEnCours = signal<boolean>(false);
  readonly dureeDernierChargementMs = signal<number | null>(null);
  readonly derniereErreur = signal<string | null>(null);

  readonly nombreLecturesSession = this.lecturesSession.asReadonly();
  readonly gardeQuotaActive = this.plafondAtteint.asReadonly();

  // Compte combien de catégories ont déjà au moins 1 snippet en cache
  readonly nombreCategoriesEnCache = computed<number>(() => {
    let total = 0;
    for (const etat of this.carteCaches().values()) {
      if (etat.listeSnippets.length > 0) {
        total++;
      }
    }
    return total;
  });

  definirFonctionTotalAttendu(fonction: (idCategorie: string) => number): void {
    this.obtenirTotalAttendu = fonction;
  }

  obtenirEtatCategorie(idCategorie: string): EtatCacheCategorie | undefined {
    return this.carteCaches().get(idCategorie);
  }

  obtenirNombreEnCache(idCategorie: string): number {
    const etat = this.carteCaches().get(idCategorie);
    return etat ? etat.listeSnippets.length : 0;
  }

  estCompletementEnCache(idCategorie: string): boolean {
    const etat = this.carteCaches().get(idCategorie);
    return etat ? etat.estComplet : false;
  }

  estEnCoursDeChargementArrierePlan(idCategorie: string): boolean {
    const etat = this.carteCaches().get(idCategorie);
    return etat ? etat.chargementArrierePlan : false;
  }

  estEnPause(idCategorie: string): boolean {
    const etat = this.carteCaches().get(idCategorie);
    return etat ? etat.enPause : false;
  }

  // ÉTAPE 1 : Charge uniquement la première page (25 éléments) puis lance l'étape 2
  async chargerPremierePage(
    idCategorie: string,
    taillePage = TAILLE_PAGE_INITIALE,
    forcerServeur = false
  ): Promise<void> {
    const jeton = ++this.jetonActif;
    this.categorieEnCours = idCategorie;
    this.derniereErreur.set(null);

    // Stopper immédiatement l'indicateur de préchargement des autres catégories
    this.arreterAutresCategories(idCategorie);

    const debutMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const etatExistant = this.carteCaches().get(idCategorie);

    // Cas A : Déjà en mémoire -> 0 lecture Firestore et affichage instantané
    if (!forcerServeur && etatExistant) {
      const aAssezDeSnippets =
        etatExistant.listeSnippets.length >= taillePage || etatExistant.estComplet;
      if (aAssezDeSnippets) {
        this.mettreAJourEtat(idCategorie, {
          ...etatExistant,
          source: 'memoire',
          chargementArrierePlan: false,
        });
        this.dureeDernierChargementMs.set(0);
        this.chargementInitialEnCours.set(false);

        if (!etatExistant.estComplet && !etatExistant.enPause && etatExistant.dernierDocument) {
          void this.lancerChargementArrierePlan(idCategorie, jeton);
        }
        return;
      }
    }

    // Activer les squelettes tout de suite avant tout `await` pour éviter tout flash vide
    this.chargementInitialEnCours.set(true);

    const limiteRequete = Math.max(TAILLE_PAGE_INITIALE, taillePage);
    const collectionSnippets = collection(this.bddFirestore, 'snippets');
    const requetePremierePage = query(
      collectionSnippets,
      where('category', '==', idCategorie),
      orderBy('legacyId', 'asc'),
      limit(limiteRequete)
    );

    // Cas B : Vérifier d'abord le cache local IndexedDB (limité à 25 documents)
    if (!forcerServeur) {
      try {
        const snapCache = await getDocsFromCache(requetePremierePage);
        if (jeton !== this.jetonActif) {
          return;
        }
        if (!snapCache.empty) {
          this.enregistrerPremiereTranche(
            idCategorie,
            snapCache.docs,
            limiteRequete,
            'indexeddb',
            debutMs
          );
          const dernierDoc = snapCache.docs[snapCache.docs.length - 1] ?? null;
          const totalAttendu = this.obtenirTotalAttendu(idCategorie);
          const dejaComplet =
            snapCache.docs.length < limiteRequete &&
            (totalAttendu === 0 || snapCache.docs.length >= totalAttendu);

          if (!dejaComplet && dernierDoc) {
            void this.lancerChargementArrierePlan(idCategorie, jeton);
          }
          return;
        }
      } catch {
        // Cache IndexedDB vide ou indisponible -> on continue vers le serveur
      }
    }

    // Cas C : Requête serveur rapide limitée à 25 snippets
    try {
      let snapServeur;
      try {
        snapServeur = await getDocsFromServer(requetePremierePage);
      } catch {
        snapServeur = await getDocs(requetePremierePage);
      }
      if (jeton !== this.jetonActif) {
        return;
      }

      this.compterLectures(snapServeur.docs.length);
      this.enregistrerPremiereTranche(
        idCategorie,
        snapServeur.docs,
        limiteRequete,
        'serveur',
        debutMs
      );

      const dernierDoc = snapServeur.docs[snapServeur.docs.length - 1] ?? null;
      const dejaComplet = snapServeur.docs.length < limiteRequete;
      if (!dejaComplet && dernierDoc) {
        void this.lancerChargementArrierePlan(idCategorie, jeton);
      }
    } catch (erreur) {
      if (jeton === this.jetonActif) {
        const msg = erreur instanceof Error ? erreur.message : String(erreur);
        this.derniereErreur.set(`Impossible de charger "${idCategorie}" : ${msg}`);
        this.chargementInitialEnCours.set(false);
      }
    }
  }

  // Enregistre les 25 premiers snippets dans la carte mémoire et coupe le chargement initial
  private enregistrerPremiereTranche(
    idCategorie: string,
    docsBruts: QueryDocumentSnapshot<DocumentData>[],
    limiteRequete: number,
    source: SourceCache,
    debutMs: number
  ): void {
    const snippets = docsBruts.map((d) => convertirDocumentEnSnippet(d, idCategorie));
    const dernierDoc = docsBruts[docsBruts.length - 1] ?? null;
    const totalAttendu = this.obtenirTotalAttendu(idCategorie);

    let estComplet = false;
    if (source === 'serveur') {
      estComplet = docsBruts.length < limiteRequete;
    } else {
      estComplet =
        docsBruts.length < limiteRequete &&
        (totalAttendu === 0 || docsBruts.length >= totalAttendu);
    }

    this.mettreAJourEtat(idCategorie, {
      listeSnippets: snippets,
      idsConnus: new Set(snippets.map((s) => s.id)),
      dernierDocument: dernierDoc,
      estComplet,
      chargementArrierePlan: false,
      enPause: false,
      source,
    });

    const finMs = typeof performance !== 'undefined' ? performance.now() : Date.now();
    this.dureeDernierChargementMs.set(Math.round(finMs - debutMs));
    this.chargementInitialEnCours.set(false);
  }

  // ÉTAPE 2 : Précharge silencieusement le reste par lots de 250 avec pause navigateur
  private async lancerChargementArrierePlan(
    idCategorie: string,
    jeton: number
  ): Promise<void> {
    const collectionSnippets = collection(this.bddFirestore, 'snippets');

    while (jeton === this.jetonActif && this.categorieEnCours === idCategorie) {
      const etatActuel = this.carteCaches().get(idCategorie);
      if (!etatActuel || etatActuel.estComplet || etatActuel.enPause || !etatActuel.dernierDocument) {
        break;
      }

      // Protection quota Spark : bloquer si l'onglet dépasse 18 000 lectures
      if (this.lecturesSession() >= PLAFOND_LECTURES_SESSION) {
        this.plafondAtteint.set(true);
        this.mettreAJourEtat(idCategorie, {
          ...etatActuel,
          chargementArrierePlan: false,
          enPause: true,
        });
        break;
      }

      this.mettreAJourEtat(idCategorie, { ...etatActuel, chargementArrierePlan: true });

      // Laisser respirer Firefox / Chrome 150ms + créneau inactif avant le lot suivant
      await attendreMomentInactif(DELAI_PAUSE_ARRIERE_PLAN_MS);
      if (jeton !== this.jetonActif || this.categorieEnCours !== idCategorie) {
        this.retirerIndicateurArrierePlan(idCategorie);
        break;
      }

      const etatAvantRequete = this.carteCaches().get(idCategorie);
      if (
        !etatAvantRequete ||
        etatAvantRequete.estComplet ||
        etatAvantRequete.enPause ||
        !etatAvantRequete.dernierDocument
      ) {
        this.retirerIndicateurArrierePlan(idCategorie);
        break;
      }

      try {
        const { docs, depuisCache } = await this.chargerLotSuivant(
          collectionSnippets,
          idCategorie,
          etatAvantRequete.dernierDocument,
          TAILLE_LOT_ARRIERE_PLAN,
          etatAvantRequete.source === 'serveur'
        );

        if (jeton !== this.jetonActif || this.categorieEnCours !== idCategorie) {
          this.retirerIndicateurArrierePlan(idCategorie);
          break;
        }

        if (!depuisCache) {
          this.compterLectures(docs.length);
        }

        const etatRecupere = this.carteCaches().get(idCategorie);
        if (!etatRecupere) {
          break;
        }

        const nouveauDernier = docs[docs.length - 1] ?? null;
        if (
          nouveauDernier &&
          etatRecupere.dernierDocument &&
          nouveauDernier.id === etatRecupere.dernierDocument.id
        ) {
          // Sécurité anti-boucle infinie si le curseur n'avance plus
          this.mettreAJourEtat(idCategorie, {
            ...etatRecupere,
            estComplet: true,
            chargementArrierePlan: false,
          });
          break;
        }

        const lotComplet = docs.length < TAILLE_LOT_ARRIERE_PLAN;
        const sourceFinale: SourceCache =
          depuisCache && etatRecupere.source !== 'serveur' ? 'indexeddb' : etatRecupere.source;

        this.fusionnerDocumentsDansEtat(
          idCategorie,
          etatRecupere,
          docs,
          nouveauDernier ?? etatRecupere.dernierDocument,
          lotComplet,
          !lotComplet,
          sourceFinale
        );

        if (lotComplet) {
          break;
        }
      } catch (erreur) {
        const etatRecupere = this.carteCaches().get(idCategorie);
        if (etatRecupere) {
          this.mettreAJourEtat(idCategorie, { ...etatRecupere, chargementArrierePlan: false });
        }
        if (jeton === this.jetonActif) {
          const msg = erreur instanceof Error ? erreur.message : String(erreur);
          this.derniereErreur.set(`Préchargement interrompu pour "${idCategorie}" : ${msg}`);
        }
        break;
      }
    }
  }

  // Charge immédiatement les lots manquants si l'utilisateur clique sur une page future
  async chargerJusquaPage(idCategorie: string, nombreVoulu: number): Promise<void> {
    const etat = this.carteCaches().get(idCategorie);
    if (!etat || etat.estComplet || etat.listeSnippets.length >= nombreVoulu) {
      return;
    }

    this.chargementPageEnCours.set(true);
    const collectionSnippets = collection(this.bddFirestore, 'snippets');
    const jeton = this.jetonActif;

    try {
      while (jeton === this.jetonActif) {
        const actuel = this.carteCaches().get(idCategorie);
        if (
          !actuel ||
          actuel.estComplet ||
          !actuel.dernierDocument ||
          actuel.listeSnippets.length >= nombreVoulu
        ) {
          break;
        }

        const manque = nombreVoulu - actuel.listeSnippets.length;
        const tailleLot = Math.max(50, Math.min(250, manque));
        const { docs, depuisCache } = await this.chargerLotSuivant(
          collectionSnippets,
          idCategorie,
          actuel.dernierDocument,
          tailleLot,
          false
        );

        if (!depuisCache) {
          this.compterLectures(docs.length);
        }

        const misAJour = this.carteCaches().get(idCategorie);
        if (!misAJour) {
          break;
        }

        const estComplet = docs.length < tailleLot;
        const nouveauDernier = docs[docs.length - 1] ?? misAJour.dernierDocument;

        this.fusionnerDocumentsDansEtat(
          idCategorie,
          misAJour,
          docs,
          nouveauDernier,
          estComplet,
          misAJour.chargementArrierePlan,
          misAJour.source
        );

        if (estComplet || docs.length === 0) {
          break;
        }
      }
    } finally {
      this.chargementPageEnCours.set(false);
    }
  }

  // Recherche légère sur Firestore (mots-clés + préfixe titre) si le cache est encore partiel
  async rechercherSurFirestoreSiPartiel(
    idCategorie: string,
    motsCles: string[]
  ): Promise<Snippet[]> {
    const etat = this.carteCaches().get(idCategorie);
    if (!etat || etat.estComplet || motsCles.length === 0) {
      return [];
    }

    const collectionSnippets = collection(this.bddFirestore, 'snippets');
    const resultatsDistants: Snippet[] = [];
    const idsVus = new Set<string>();

    // Étape 1 : Recherche par mots-clés (`array-contains-any`, max 10 jetons)
    try {
      const reqMots = query(
        collectionSnippets,
        where('category', '==', idCategorie),
        where('keywords', 'array-contains-any', motsCles.slice(0, 10)),
        limit(50)
      );
      const snap = await getDocs(reqMots);
      this.compterLectures(snap.docs.length);
      for (const d of snap.docs) {
        if (!idsVus.has(d.id)) {
          idsVus.add(d.id);
          resultatsDistants.push(convertirDocumentEnSnippet(d, idCategorie));
        }
      }
    } catch {
      // On ignore silencieusement si l'index est en cours de construction
    }

    // Étape 2 : Recherche par préfixe de titre (minuscule + première lettre majuscule)
    const premierMot = motsCles[0];
    if (premierMot && premierMot.length >= 2) {
      const variantesPrefixe = Array.from(
        new Set([premierMot, premierMot.charAt(0).toUpperCase() + premierMot.slice(1)])
      );
      for (const prefixe of variantesPrefixe) {
        try {
          const reqTitre = query(
            collectionSnippets,
            where('category', '==', idCategorie),
            where('title', '>=', prefixe),
            where('title', '<=', prefixe + '\uf8ff'),
            limit(25)
          );
          const snap = await getDocs(reqTitre);
          this.compterLectures(snap.docs.length);
          for (const d of snap.docs) {
            if (!idsVus.has(d.id)) {
              idsVus.add(d.id);
              resultatsDistants.push(convertirDocumentEnSnippet(d, idCategorie));
            }
          }
        } catch {
          // On ignore et on garde les résultats déjà trouvés en mémoire
        }
      }
    }

    // Étape 3 : Fusionner les résultats distants dans le cache sans toucher au curseur
    if (resultatsDistants.length > 0) {
      const actuel = this.carteCaches().get(idCategorie);
      if (actuel) {
        const listeCopiee = actuel.listeSnippets.slice();
        const idsCopie = new Set(actuel.idsConnus);
        let ajoutes = 0;

        for (const snippetTrouve of resultatsDistants) {
          if (!idsCopie.has(snippetTrouve.id)) {
            idsCopie.add(snippetTrouve.id);
            listeCopiee.push(snippetTrouve);
            ajoutes++;
          }
        }
        if (ajoutes > 0) {
          this.mettreAJourEtat(idCategorie, {
            ...actuel,
            listeSnippets: listeCopiee,
            idsConnus: idsCopie,
          });
        }
      }
    }

    return resultatsDistants;
  }

  mettreEnPauseChargement(idCategorie = this.categorieEnCours): void {
    const etat = this.carteCaches().get(idCategorie);
    if (etat) {
      this.mettreAJourEtat(idCategorie, {
        ...etat,
        enPause: true,
        chargementArrierePlan: false,
      });
    }
  }

  reprendreChargement(idCategorie = this.categorieEnCours): void {
    const etat = this.carteCaches().get(idCategorie);
    if (!etat || etat.estComplet || !etat.dernierDocument) {
      return;
    }
    if (this.plafondAtteint()) {
      this.plafondAtteint.set(false);
      this.lecturesSession.set(0);
    }
    this.mettreAJourEtat(idCategorie, { ...etat, enPause: false });
    if (idCategorie === this.categorieEnCours) {
      void this.lancerChargementArrierePlan(idCategorie, this.jetonActif);
    }
  }

  ajouterSnippetEnTete(snippet: Snippet): void {
    const etat = this.carteCaches().get(snippet.category);
    if (!etat || etat.idsConnus.has(snippet.id)) {
      return;
    }
    const nouveauxIds = new Set(etat.idsConnus);
    nouveauxIds.add(snippet.id);
    this.mettreAJourEtat(snippet.category, {
      ...etat,
      listeSnippets: [snippet, ...etat.listeSnippets],
      idsConnus: nouveauxIds,
    });
  }

  remplacerSnippetDansCache(snippet: Snippet): void {
    const etat = this.carteCaches().get(snippet.category);
    if (!etat) {
      return;
    }
    this.mettreAJourEtat(snippet.category, {
      ...etat,
      listeSnippets: etat.listeSnippets.map((s) => (s.id === snippet.id ? snippet : s)),
    });
  }

  supprimerSnippetDuCache(idCategorie: string, idSnippet: string): void {
    const etat = this.carteCaches().get(idCategorie);
    if (!etat) {
      return;
    }
    const nouveauxIds = new Set(etat.idsConnus);
    nouveauxIds.delete(idSnippet);
    this.mettreAJourEtat(idCategorie, {
      ...etat,
      listeSnippets: etat.listeSnippets.filter((s) => s.id !== idSnippet),
      idsConnus: nouveauxIds,
    });
  }

  // Lit le lot suivant depuis IndexedDB si disponible en entier, sinon depuis Firestore
  private async chargerLotSuivant(
    collectionSnippets: ReturnType<typeof collection>,
    idCategorie: string,
    apresDocument: QueryDocumentSnapshot<DocumentData>,
    tailleLot: number,
    prefererServeur: boolean
  ): Promise<{ docs: QueryDocumentSnapshot<DocumentData>[]; depuisCache: boolean }> {
    const requeteSuivante = query(
      collectionSnippets,
      where('category', '==', idCategorie),
      orderBy('legacyId', 'asc'),
      startAfter(apresDocument),
      limit(tailleLot)
    );

    if (!prefererServeur) {
      try {
        const snapCache = await getDocsFromCache(requeteSuivante);
        if (snapCache.docs.length === tailleLot) {
          return { docs: snapCache.docs, depuisCache: true };
        }
        const totalAttendu = this.obtenirTotalAttendu(idCategorie);
        const nombreActuel = this.obtenirNombreEnCache(idCategorie);
        if (
          snapCache.docs.length > 0 &&
          totalAttendu > 0 &&
          nombreActuel + snapCache.docs.length >= totalAttendu
        ) {
          return { docs: snapCache.docs, depuisCache: true };
        }
      } catch {
        // Bascule normale vers le serveur
      }
    }

    const snapServeur = await getDocs(requeteSuivante);
    return { docs: snapServeur.docs, depuisCache: false };
  }

  // Fusionne sans doublons un nouveau paquet de documents dans l'état d'une catégorie
  private fusionnerDocumentsDansEtat(
    idCategorie: string,
    etatPrecedent: EtatCacheCategorie,
    docs: QueryDocumentSnapshot<DocumentData>[],
    dernierDocument: QueryDocumentSnapshot<DocumentData> | null,
    estComplet: boolean,
    chargementArrierePlan: boolean,
    source: SourceCache
  ): void {
    const nouvelleListe = etatPrecedent.listeSnippets.slice();
    const nouveauxIds = new Set(etatPrecedent.idsConnus);

    for (const docSnap of docs) {
      if (!nouveauxIds.has(docSnap.id)) {
        nouveauxIds.add(docSnap.id);
        nouvelleListe.push(convertirDocumentEnSnippet(docSnap, idCategorie));
      }
    }

    this.mettreAJourEtat(idCategorie, {
      listeSnippets: nouvelleListe,
      idsConnus: nouveauxIds,
      dernierDocument,
      estComplet,
      chargementArrierePlan,
      enPause: false,
      source,
    });
  }

  private arreterAutresCategories(idCategorieActive: string): void {
    const nouvelleCarte = new Map(this.carteCaches());
    let modifie = false;
    for (const [id, etat] of nouvelleCarte.entries()) {
      if (id !== idCategorieActive && etat.chargementArrierePlan) {
        nouvelleCarte.set(id, { ...etat, chargementArrierePlan: false });
        modifie = true;
      }
    }
    if (modifie) {
      this.carteCaches.set(nouvelleCarte);
    }
  }

  private retirerIndicateurArrierePlan(idCategorie: string): void {
    const etat = this.carteCaches().get(idCategorie);
    if (etat && etat.chargementArrierePlan) {
      this.mettreAJourEtat(idCategorie, { ...etat, chargementArrierePlan: false });
    }
  }

  private mettreAJourEtat(idCategorie: string, etat: EtatCacheCategorie): void {
    const nouvelleCarte = new Map(this.carteCaches());
    nouvelleCarte.set(idCategorie, etat);
    this.carteCaches.set(nouvelleCarte);
  }

  private compterLectures(nombre: number): void {
    if (nombre > 0) {
      this.lecturesSession.update((v) => v + nombre);
    }
  }
}
