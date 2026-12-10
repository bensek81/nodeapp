/**
 * ============================================================================
 * FICHIER : src/app/pages/connexion/connexion.page.ts
 * ----------------------------------------------------------------------------
 * 1. Ce que fait ce fichier :
 *    Affiche la fenêtre de connexion administrateur (`/login`) par Email et
 *    Mot de passe via Firebase Authentication.
 *    Elle peut être fermée facilement via le bouton `✕`, le bouton "Annuler /
 *    Retour aux snippets", le clic sur le fond ou la touche `Échap`.
 *
 * 2. Comment il se connecte au reste de l'application :
 *    Appelle `ServiceAuth.seConnecter()` pour déverrouiller les fonctions
 *    d'édition CRUD dans `PageAccueilHub`, `PageLiens` et `PageFichiers`.
 * ============================================================================
 */

import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  inject,
  signal,
} from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ServiceAuth } from '../../services/service-auth';

// Traduit les codes d'erreur techniques de Firebase Auth en messages simples
function traduireErreurConnexion(erreur: unknown): string {
  const code = (erreur as { code?: string } | null)?.code ?? '';
  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Email ou mot de passe incorrect. Vérifiez vos identifiants administrateur.';
    case 'auth/invalid-email':
      return 'Veuillez saisir une adresse email valide.';
    case 'auth/too-many-requests':
      return 'Trop de tentatives échouées. Veuillez patienter avant de réessayer.';
    case 'auth/network-request-failed':
      return 'Erreur réseau lors de la connexion à Firebase Auth.';
    default:
      return erreur instanceof Error ? erreur.message : 'Échec de la connexion.';
  }
}

@Component({
  selector: 'app-connexion',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      class="login-backdrop"
      (click)="surClicArrierePlan($event)"
      data-testid="login-backdrop"
    >
      <div
        class="card login-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="login-modal-title"
      >
        <div class="login-top">
          <span class="badge">Accès Administrateur</span>
          <button
            type="button"
            class="icon-btn"
            (click)="fermerConnexion()"
            [disabled]="envoiEnCours()"
            aria-label="Fermer la fenêtre de connexion"
            data-testid="login-close-btn"
          >
            ✕
          </button>
        </div>

        <div class="login-head">
          <h1 id="login-modal-title">Connexion à Snippets Hub</h1>
          <p class="muted">
            La consultation, la recherche et le téléchargement sont publics. Connectez-vous
            avec votre compte Firebase pour créer, modifier ou supprimer des snippets.
          </p>
        </div>

        @if (serviceAuth.estConnecteAdmin()) {
          <div class="signed-in-box">
            <p>
              Connecté en tant que <strong>{{ serviceAuth.utilisateurConnecte()?.email }}</strong>
            </p>
            <div class="actions">
              <button type="button" class="btn btn-primary" (click)="allerAccueil()">
                Retour aux snippets
              </button>
              <button type="button" class="btn btn-secondary" (click)="seDeconnecter()">
                Se déconnecter
              </button>
            </div>
          </div>
        } @else {
          <form class="login-form" (ngSubmit)="validerConnexion()" novalidate>
            <label>
              <span>Email</span>
              <input
                type="email"
                [(ngModel)]="champEmail"
                name="email"
                required
                [disabled]="envoiEnCours()"
                autocomplete="email"
                placeholder="admin@exemple.com"
              />
            </label>

            <label>
              <span>Mot de passe</span>
              <input
                type="password"
                [(ngModel)]="champMotDePasse"
                name="password"
                required
                [disabled]="envoiEnCours()"
                autocomplete="current-password"
                placeholder="••••••••"
              />
            </label>

            @if (messageErreur()) {
              <p class="error-text" role="alert">{{ messageErreur() }}</p>
            }

            <div class="actions">
              <button
                type="button"
                class="btn btn-ghost"
                (click)="fermerConnexion()"
                [disabled]="envoiEnCours()"
                data-testid="login-cancel-btn"
              >
                Annuler / Retour aux snippets
              </button>
              <button type="submit" class="btn btn-primary" [disabled]="envoiEnCours()">
                @if (envoiEnCours()) {
                  Connexion...
                } @else {
                  Se connecter
                }
              </button>
            </div>
          </form>

          <div class="back-link-row">
            <a routerLink="/" class="back-home-link">← Retour à l'accueil Snippets Hub</a>
          </div>
        }
      </div>
    </section>
  `,
  styles: [
    `
      .login-backdrop {
        position: fixed;
        inset: 0;
        background: rgba(5, 8, 16, 0.72);
        backdrop-filter: blur(4px);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 1rem;
        z-index: 900;
      }
      .login-card {
        width: min(460px, 100%);
        padding: 1.4rem 1.5rem;
        display: flex;
        flex-direction: column;
        gap: 1rem;
        box-shadow: 0 24px 64px rgba(0, 0, 0, 0.45);
      }
      .login-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.75rem;
      }
      .icon-btn {
        border: 1px solid var(--border-color);
        background: transparent;
        color: var(--text-muted);
        border-radius: 6px;
        width: 32px;
        height: 32px;
        cursor: pointer;
        font-size: 0.95rem;
      }
      .icon-btn:hover:not(:disabled) {
        color: var(--text-primary);
        border-color: var(--text-muted);
      }
      .badge {
        display: inline-block;
        font-size: 0.72rem;
        font-weight: 700;
        text-transform: uppercase;
        padding: 0.15rem 0.5rem;
        border-radius: 999px;
        background: var(--accent-soft);
        color: var(--accent);
      }
      h1 {
        margin: 0 0 0.3rem;
        font-size: 1.35rem;
      }
      .muted {
        margin: 0;
        font-size: 0.86rem;
        color: var(--text-muted);
      }
      .login-form {
        display: flex;
        flex-direction: column;
        gap: 0.85rem;
      }
      .login-form label {
        display: flex;
        flex-direction: column;
        gap: 0.35rem;
        font-size: 0.85rem;
        font-weight: 600;
      }
      .login-form input {
        background: var(--input-bg);
        color: var(--text-primary);
        border: 1px solid var(--border-color);
        border-radius: 8px;
        padding: 0.6rem 0.75rem;
        font: inherit;
      }
      .error-text {
        margin: 0;
        color: var(--danger);
        font-size: 0.85rem;
      }
      .signed-in-box {
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
      }
      .actions {
        display: flex;
        gap: 0.6rem;
        flex-wrap: wrap;
        justify-content: flex-end;
      }
      .back-link-row {
        border-top: 1px solid var(--border-color);
        padding-top: 0.75rem;
        font-size: 0.84rem;
      }
      .back-home-link {
        color: var(--accent);
        text-decoration: none;
      }
      .back-home-link:hover {
        text-decoration: underline;
      }
    `,
  ],
})
export class PageConnexion {
  readonly serviceAuth = inject(ServiceAuth);
  private readonly routeur = inject(Router);
  private readonly historiqueNavigateur = inject(Location);

  champEmail = '';
  champMotDePasse = '';
  readonly envoiEnCours = signal<boolean>(false);
  readonly messageErreur = signal<string | null>(null);

  @HostListener('document:keydown.escape', ['$event'])
  surToucheEchap(evenement: Event): void {
    if (this.envoiEnCours()) {
      return;
    }
    evenement.preventDefault();
    this.fermerConnexion();
  }

  surClicArrierePlan(evenement: MouseEvent): void {
    if (this.envoiEnCours()) {
      return;
    }
    if (evenement.target === evenement.currentTarget) {
      this.fermerConnexion();
    }
  }

  // Revient à la page précédente ou à l'accueil
  fermerConnexion(): void {
    if (this.envoiEnCours()) {
      return;
    }
    if (typeof window !== 'undefined' && window.history.length > 1) {
      this.historiqueNavigateur.back();
    } else {
      void this.routeur.navigateByUrl('/');
    }
  }

  async validerConnexion(): Promise<void> {
    this.messageErreur.set(null);
    if (!this.champEmail.trim()) {
      this.messageErreur.set('Veuillez saisir votre adresse email administrateur.');
      return;
    }
    if (!this.champMotDePasse) {
      this.messageErreur.set('Veuillez saisir votre mot de passe.');
      return;
    }

    this.envoiEnCours.set(true);
    try {
      await this.serviceAuth.seConnecter(this.champEmail, this.champMotDePasse);
      await this.routeur.navigateByUrl('/');
    } catch (erreur) {
      this.messageErreur.set(traduireErreurConnexion(erreur));
    } finally {
      this.envoiEnCours.set(false);
    }
  }

  async seDeconnecter(): Promise<void> {
    await this.serviceAuth.seDeconnecter();
  }

  allerAccueil(): void {
    void this.routeur.navigateByUrl('/');
  }
}
