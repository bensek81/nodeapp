/**
 * ============================================================================
 * FICHIER : src/app/services/service-auth.ts
 * ----------------------------------------------------------------------------
 * 1. Ce que fait ce fichier :
 *    Gère l'authentification Firebase (Email/Mot de passe) pour l'accès
 *    administrateur et expose l'état de connexion via des Signals Angular.
 *
 * 2. Comment il se connecte au reste de l'application :
 *    Utilisé par `PageConnexion` (connexion/déconnexion), `ApplicationPrincipale`
 *    et `PageAccueilHub` (affichage des boutons Créer/Modifier/Supprimer) ainsi
 *    que par `gardeAdmin`.
 * ============================================================================
 */

import { Injectable, computed, inject, signal } from '@angular/core';
import { deleteApp, initializeApp } from '@angular/fire/app';
import {
  Auth,
  EmailAuthProvider,
  User,
  authState,
  createUserWithEmailAndPassword,
  getAuth,
  reauthenticateWithCredential,
  signInWithEmailAndPassword,
  signOut,
  updatePassword,
} from '@angular/fire/auth';
import {
  Firestore,
  collection,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
} from '@angular/fire/firestore';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { environment } from '../../environments/environment';
import { AdminEnregistre } from '../modeles/snippet.modele';
import { convertirDateSure } from './service-cache-snippets';

@Injectable({ providedIn: 'root' })
export class ServiceAuth {
  private readonly authFirebase = inject(Auth);
  private readonly bddFirestore = inject(Firestore);

  // Signal contenant l'utilisateur Firebase connecté (ou null si visiteur public)
  readonly utilisateurConnecte = signal<User | null>(null);

  // Indique que Firebase Auth a fini de vérifier la session au démarrage
  readonly authPrete = signal<boolean>(false);

  // Signal calculé : vrai uniquement si un administrateur est connecté
  readonly estConnecteAdmin = computed(() => this.utilisateurConnecte() !== null);

  // Liste des administrateurs enregistrés dans Firestore `admins`
  readonly listeAdmins = signal<AdminEnregistre[]>([]);
  readonly chargementAdmins = signal<boolean>(false);

  constructor() {
    // Étape 1 : Écouter en continu les changements d'état de session Firebase
    authState(this.authFirebase)
      .pipe(takeUntilDestroyed())
      .subscribe((utilisateur) => {
        this.utilisateurConnecte.set(utilisateur);
        this.authPrete.set(true);
      });
  }

  // Connecte un administrateur avec son email et son mot de passe
  async seConnecter(email: string, motDePasse: string): Promise<User> {
    const resultat = await signInWithEmailAndPassword(
      this.authFirebase,
      email.trim(),
      motDePasse
    );
    return resultat.user;
  }

  // Déconnecte l'administrateur courant
  async seDeconnecter(): Promise<void> {
    this.listeAdmins.set([]);
    await signOut(this.authFirebase);
  }

  // Charge la liste des administrateurs enregistrés dans la collection Firestore `admins`
  async chargerListeAdmins(): Promise<void> {
    if (!this.authFirebase.currentUser) {
      return;
    }
    this.chargementAdmins.set(true);
    try {
      const requete = query(
        collection(this.bddFirestore, 'admins'),
        orderBy('createdAt', 'desc')
      );
      const snap = await getDocs(requete);
      const admins: AdminEnregistre[] = snap.docs.map((docSnap) => {
        const d = docSnap.data();
        return {
          uid: docSnap.id,
          email: String(d['email'] ?? ''),
          createdAt: d['createdAt'] ? convertirDateSure(d['createdAt']) : null,
          createdBy: String(d['createdBy'] ?? ''),
        };
      });
      this.listeAdmins.set(admins);
    } finally {
      this.chargementAdmins.set(false);
    }
  }

  // Modifie le mot de passe de l'administrateur connecté après ré-authentification
  async modifierMotDePasseAdmin(
    motDePasseActuel: string,
    nouveauMotDePasse: string
  ): Promise<void> {
    // Étape 1 : Vérifier que l'administrateur courant est bien connecté
    const utilisateur = this.authFirebase.currentUser;
    if (!utilisateur || !utilisateur.email) {
      throw new Error('Aucun administrateur connecté.');
    }

    try {
      // Étape 2 : Ré-authentifier avec le mot de passe actuel pour éviter `auth/requires-recent-login`
      const identifiant = EmailAuthProvider.credential(
        utilisateur.email,
        motDePasseActuel
      );
      await reauthenticateWithCredential(utilisateur, identifiant);

      // Étape 3 : Mettre à jour le mot de passe dans Firebase Auth
      await updatePassword(utilisateur, nouveauMotDePasse);
    } catch (erreur) {
      throw new Error(this.traduireErreurAuth(erreur));
    }
  }

  // Ajoute un nouvel administrateur sans déconnecter l'administrateur actif
  async ajouterNouvelAdmin(
    emailNouvelAdmin: string,
    motDePasseTemporaire: string
  ): Promise<AdminEnregistre> {
    const adminCourant = this.authFirebase.currentUser;
    if (!adminCourant || !adminCourant.email) {
      throw new Error('Vous devez être connecté en tant qu’administrateur.');
    }

    const emailNettoye = emailNouvelAdmin.trim().toLowerCase();
    // Étape 1 : Initialiser une application Firebase secondaire temporaire et isolée
    const nomAppTemp = `creationAdminTemp_${Date.now()}`;
    const appSecondaire = initializeApp(environment.firebase, nomAppTemp);
    const authSecondaire = getAuth(appSecondaire);

    try {
      // Étape 2 : Créer le compte sur l'instance secondaire (n'affecte pas la session courante)
      const cred = await createUserWithEmailAndPassword(
        authSecondaire,
        emailNettoye,
        motDePasseTemporaire
      );

      // Étape 3 : Enregistrer une fiche légère dans Firestore `admins/{uid}`
      const createur = adminCourant.email;
      await setDoc(doc(this.bddFirestore, 'admins', cred.user.uid), {
        email: emailNettoye,
        createdAt: serverTimestamp(),
        createdBy: createur,
      });

      const nouvelAdmin: AdminEnregistre = {
        uid: cred.user.uid,
        email: emailNettoye,
        createdAt: new Date(),
        createdBy: createur,
      };
      this.listeAdmins.update((liste) => [nouvelAdmin, ...liste]);
      return nouvelAdmin;
    } catch (erreur) {
      throw new Error(this.traduireErreurAuth(erreur));
    } finally {
      // Étape 4 : Toujours déconnecter et supprimer l'instance secondaire pour libérer la mémoire
      try {
        await signOut(authSecondaire);
      } catch {
        // Ignorer si aucune session secondaire n'était active
      }
      await deleteApp(appSecondaire);
    }
  }

  // Transforme les codes d'erreur Firebase Auth en messages français clairs
  private traduireErreurAuth(erreur: unknown): string {
    const code =
      typeof erreur === 'object' && erreur !== null && 'code' in erreur
        ? String((erreur as { code: unknown }).code)
        : '';

    switch (code) {
      case 'auth/wrong-password':
      case 'auth/invalid-credential':
        return 'Mot de passe actuel incorrect.';
      case 'auth/weak-password':
        return 'Le mot de passe doit contenir au moins 6 caractères.';
      case 'auth/email-already-in-use':
        return 'Cet email est déjà utilisé par un autre compte.';
      case 'auth/invalid-email':
        return 'Adresse email invalide.';
      case 'auth/too-many-requests':
        return 'Trop de tentatives. Veuillez réessayer dans quelques instants.';
      case 'auth/requires-recent-login':
        return 'Session trop ancienne. Veuillez vous reconnecter puis réessayer.';
      default:
        return erreur instanceof Error ? erreur.message : String(erreur);
    }
  }
}
