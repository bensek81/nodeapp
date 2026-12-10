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
import {
  Auth,
  User,
  authState,
  signInWithEmailAndPassword,
  signOut,
} from '@angular/fire/auth';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Injectable({ providedIn: 'root' })
export class ServiceAuth {
  private readonly authFirebase = inject(Auth);

  // Signal contenant l'utilisateur Firebase connecté (ou null si visiteur public)
  readonly utilisateurConnecte = signal<User | null>(null);

  // Indique que Firebase Auth a fini de vérifier la session au démarrage
  readonly authPrete = signal<boolean>(false);

  // Signal calculé : vrai uniquement si un administrateur est connecté
  readonly estConnecteAdmin = computed(() => this.utilisateurConnecte() !== null);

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
    await signOut(this.authFirebase);
  }
}
