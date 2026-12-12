/**
 * ============================================================================
 * FICHIER : src/app/composants/fenetre-admin/fenetre-admin.composant.ts
 * ----------------------------------------------------------------------------
 * 1. Ce que fait ce fichier :
 *    Affiche la fenêtre modale « Gestion du compte Admin » avec deux onglets :
 *    - Onglet A : Modifier le mot de passe de l'administrateur connecté
 *      (ré-authentification préalable + `updatePassword`).
 *    - Onglet B : Ajouter un nouvel administrateur sans déconnecter le compte
 *      actif (instance Firebase secondaire) + liste des admins `admins`.
 *
 * 2. Comment il se connecte au reste de l'application :
 *    Ouvert depuis la barre supérieure (`app.html`) au clic sur le badge vert
 *    `● Admin`, et utilise `ServiceAuth` pour toutes les opérations.
 * ============================================================================
 */

import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  OnInit,
  inject,
  output,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ServiceAuth } from '../../services/service-auth';

export type OngletFenetreAdmin = 'motdepasse' | 'admins';

@Component({
  selector: 'app-fenetre-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="modal-backdrop"
      data-testid="admin-modal-backdrop"
      (click)="surClicArrierePlan($event)"
    >
      <div
        class="modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="admin-modal-title"
      >
        <header class="modal-header">
          <div class="header-title-block">
            <span class="badge">● Compte Administrateur</span>
            <h2 id="admin-modal-title">Gestion du compte Admin</h2>
            @if (serviceAuth.utilisateurConnecte()?.email; as emailAdmin) {
              <p class="header-subtitle">Connecté en tant que : <strong>{{ emailAdmin }}</strong></p>
            }
          </div>
          <button
            type="button"
            class="icon-btn"
            (click)="tenterFermeture()"
            [disabled]="actionEnCours()"
            aria-label="Fermer la fenêtre"
            data-testid="admin-modal-close"
          >
            ✕
          </button>
        </header>

        <!-- Onglets de navigation entre les deux sections -->
        <div class="admin-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            class="tab-btn"
            [class.active]="ongletActif() === 'motdepasse'"
            [attr.aria-selected]="ongletActif() === 'motdepasse'"
            (click)="changerOnglet('motdepasse')"
            [disabled]="actionEnCours()"
            data-testid="tab-password"
          >
            Modifier mon mot de passe
          </button>
          <button
            type="button"
            role="tab"
            class="tab-btn"
            [class.active]="ongletActif() === 'admins'"
            [attr.aria-selected]="ongletActif() === 'admins'"
            (click)="changerOnglet('admins')"
            [disabled]="actionEnCours()"
            data-testid="tab-admins"
          >
            Ajouter un administrateur
          </button>
        </div>

        <div class="modal-body">
          <!-- SECTION A : Modifier le mot de passe courant -->
          @if (ongletActif() === 'motdepasse') {
            <form class="form-grid" (ngSubmit)="validerChangementMotDePasse()">
              <label>
                <span>Mot de passe actuel</span>
                <input
                  type="password"
                  [(ngModel)]="motDePasseActuel"
                  name="currentPassword"
                  autocomplete="current-password"
                  required
                  [disabled]="actionEnCours()"
                  placeholder="••••••••"
                  data-testid="current-password-input"
                />
              </label>

              <label>
                <span>Nouveau mot de passe (min. 6 caractères)</span>
                <input
                  type="password"
                  [(ngModel)]="nouveauMotDePasse"
                  name="newPassword"
                  autocomplete="new-password"
                  minlength="6"
                  required
                  [disabled]="actionEnCours()"
                  placeholder="••••••••"
                  data-testid="new-password-input"
                />
              </label>

              <label>
                <span>Confirmer le nouveau mot de passe</span>
                <input
                  type="password"
                  [(ngModel)]="confirmerMotDePasse"
                  name="confirmPassword"
                  autocomplete="new-password"
                  minlength="6"
                  required
                  [disabled]="actionEnCours()"
                  placeholder="••••••••"
                  data-testid="confirm-password-input"
                />
              </label>

              @if (messageErreur()) {
                <p class="form-error" role="alert">{{ messageErreur() }}</p>
              }
              @if (messageSucces()) {
                <p class="form-success" role="status">{{ messageSucces() }}</p>
              }

              <footer class="modal-footer">
                <button
                  type="button"
                  class="btn btn-ghost"
                  (click)="tenterFermeture()"
                  [disabled]="actionEnCours()"
                >
                  Fermer
                </button>
                <button
                  type="submit"
                  class="btn btn-primary"
                  [disabled]="actionEnCours()"
                  data-testid="save-password-btn"
                >
                  @if (actionEnCours()) {
                    Mise à jour...
                  } @else {
                    Mettre à jour le mot de passe
                  }
                </button>
              </footer>
            </form>
          }

          <!-- SECTION B : Ajouter un nouvel administrateur sans déconnexion -->
          @if (ongletActif() === 'admins') {
            <form class="form-grid" (ngSubmit)="validerAjoutAdmin()">
              <label>
                <span>Email du nouvel administrateur</span>
                <input
                  type="email"
                  [(ngModel)]="emailNouvelAdmin"
                  name="newAdminEmail"
                  autocomplete="off"
                  required
                  [disabled]="actionEnCours()"
                  placeholder="collegue@exemple.com"
                  data-testid="new-admin-email-input"
                />
              </label>

              <label>
                <span>Mot de passe temporaire (min. 6 caractères)</span>
                <div class="password-toggle-row">
                  <input
                    [type]="afficherMdpTemp() ? 'text' : 'password'"
                    [(ngModel)]="motDePasseTemporaire"
                    name="tempPassword"
                    autocomplete="new-password"
                    minlength="6"
                    required
                    [disabled]="actionEnCours()"
                    placeholder="Mot de passe initial"
                    data-testid="temp-password-input"
                  />
                  <button
                    type="button"
                    class="btn btn-secondary"
                    (click)="basculerAffichageMdpTemp()"
                    [disabled]="actionEnCours()"
                    data-testid="toggle-temp-password-btn"
                  >
                    @if (afficherMdpTemp()) {
                      Masquer
                    } @else {
                      Afficher
                    }
                  </button>
                </div>
              </label>

              @if (messageErreur()) {
                <p class="form-error" role="alert">{{ messageErreur() }}</p>
              }
              @if (messageSucces()) {
                <p class="form-success" role="status">{{ messageSucces() }}</p>
              }

              <footer class="modal-footer">
                <button
                  type="button"
                  class="btn btn-ghost"
                  (click)="tenterFermeture()"
                  [disabled]="actionEnCours()"
                >
                  Fermer
                </button>
                <button
                  type="submit"
                  class="btn btn-primary"
                  [disabled]="actionEnCours()"
                  data-testid="create-admin-btn"
                >
                  @if (actionEnCours()) {
                    Création en cours...
                  } @else {
                    Créer l'administrateur
                  }
                </button>
              </footer>
            </form>

            <!-- Liste des administrateurs enregistrés dans Firestore -->
            <div class="admins-list-box">
              <div class="admins-list-header">
                <h3>Administrateurs enregistrés</h3>
                <button
                  type="button"
                  class="mini-btn"
                  (click)="actualiserListeAdmins()"
                  [disabled]="serviceAuth.chargementAdmins()"
                >
                  Actualiser
                </button>
              </div>

              @if (serviceAuth.chargementAdmins()) {
                <p class="muted">Chargement de la liste...</p>
              } @else if (erreurListeAdmins()) {
                <p class="form-error">{{ erreurListeAdmins() }}</p>
              } @else if (serviceAuth.listeAdmins().length === 0) {
                <p class="muted">
                  Aucun administrateur supplémentaire enregistré dans Firestore pour le moment.
                </p>
              } @else {
                <ul class="admins-list">
                  @for (admin of serviceAuth.listeAdmins(); track admin.uid) {
                    <li>
                      <div>
                        <strong>{{ admin.email }}</strong>
                        @if (admin.createdBy) {
                          <small> · ajouté par {{ admin.createdBy }}</small>
                        }
                      </div>
                      @if (admin.createdAt) {
                        <span class="muted">{{ admin.createdAt | date: 'dd/MM/yyyy HH:mm' }}</span>
                      }
                    </li>
                  }
                </ul>
              }
            </div>
          }
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .modal-backdrop {
        position: fixed;
        inset: 0;
        background: rgba(5, 8, 16, 0.72);
        backdrop-filter: blur(4px);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 1rem;
        z-index: 1000;
      }
      .modal-panel {
        width: min(620px, 100%);
        max-height: 90vh;
        display: flex;
        flex-direction: column;
        background: var(--surface);
        border: 1px solid var(--border-color);
        border-radius: 12px;
        box-shadow: 0 24px 64px rgba(0, 0, 0, 0.45);
        overflow: hidden;
      }
      .modal-header {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 1rem;
        padding: 1rem 1.25rem;
        border-bottom: 1px solid var(--border-color);
      }
      .modal-header h2 {
        margin: 0.35rem 0 0;
        font-size: 1.12rem;
      }
      .header-subtitle {
        margin: 0.25rem 0 0;
        font-size: 0.82rem;
        color: var(--text-muted);
      }
      .badge {
        display: inline-block;
        font-size: 0.72rem;
        font-weight: 600;
        padding: 0.15rem 0.55rem;
        border-radius: 999px;
        background: var(--success-soft);
        color: var(--success);
      }
      .icon-btn {
        border: 1px solid var(--border-color);
        background: transparent;
        color: var(--text-muted);
        border-radius: 6px;
        width: 32px;
        height: 32px;
        flex-shrink: 0;
        cursor: pointer;
      }
      .icon-btn:hover:not(:disabled) {
        color: var(--text-primary);
        border-color: var(--text-muted);
      }
      .admin-tabs {
        display: flex;
        gap: 0.5rem;
        padding: 0.75rem 1.25rem 0;
        border-bottom: 1px solid var(--border-color);
        background: var(--surface-elevated);
      }
      .tab-btn {
        border: none;
        background: transparent;
        color: var(--text-muted);
        font: inherit;
        font-size: 0.88rem;
        font-weight: 500;
        padding: 0.5rem 0.75rem 0.65rem;
        border-bottom: 2px solid transparent;
        cursor: pointer;
      }
      .tab-btn.active {
        color: var(--accent);
        border-bottom-color: var(--accent);
        font-weight: 600;
      }
      .modal-body {
        padding: 1.25rem;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        gap: 1.15rem;
      }
      .form-grid {
        display: flex;
        flex-direction: column;
        gap: 0.9rem;
      }
      .form-grid label {
        display: flex;
        flex-direction: column;
        gap: 0.35rem;
        font-size: 0.85rem;
        font-weight: 500;
      }
      .form-grid input {
        background: var(--input-bg);
        color: var(--text-primary);
        border: 1px solid var(--border-color);
        border-radius: 8px;
        padding: 0.55rem 0.75rem;
        font: inherit;
      }
      .password-toggle-row {
        display: flex;
        gap: 0.5rem;
      }
      .password-toggle-row input {
        flex: 1;
        min-width: 0;
      }
      .form-error {
        color: var(--danger);
        background: var(--danger-soft, rgba(239, 68, 68, 0.1));
        border: 1px solid var(--danger);
        border-radius: 8px;
        padding: 0.55rem 0.75rem;
        font-size: 0.85rem;
        margin: 0;
      }
      .form-success {
        color: var(--success);
        background: var(--success-soft);
        border: 1px solid var(--success);
        border-radius: 8px;
        padding: 0.55rem 0.75rem;
        font-size: 0.85rem;
        margin: 0;
      }
      .modal-footer {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 0.5rem;
        padding-top: 0.35rem;
      }
      .admins-list-box {
        border-top: 1px solid var(--border-color);
        padding-top: 1rem;
        display: flex;
        flex-direction: column;
        gap: 0.65rem;
      }
      .admins-list-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
      }
      .admins-list-header h3 {
        margin: 0;
        font-size: 0.92rem;
      }
      .admins-list {
        list-style: none;
        margin: 0;
        padding: 0;
        display: flex;
        flex-direction: column;
        gap: 0.45rem;
      }
      .admins-list li {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.75rem;
        padding: 0.5rem 0.75rem;
        border-radius: 8px;
        background: var(--surface-elevated);
        border: 1px solid var(--border-color);
        font-size: 0.83rem;
        flex-wrap: wrap;
      }
      .admins-list small {
        color: var(--text-muted);
      }
      .muted {
        color: var(--text-muted);
        font-size: 0.83rem;
        margin: 0;
      }
    `,
  ],
})
export class ComposantFenetreAdmin implements OnInit {
  readonly serviceAuth = inject(ServiceAuth);

  // Événement émis quand l'utilisateur ferme la fenêtre
  readonly fermee = output<void>();

  // Onglet actif ('motdepasse' ou 'admins')
  readonly ongletActif = signal<OngletFenetreAdmin>('motdepasse');

  // États d'attente et de retour utilisateur
  readonly actionEnCours = signal<boolean>(false);
  readonly afficherMdpTemp = signal<boolean>(false);
  readonly messageErreur = signal<string | null>(null);
  readonly messageSucces = signal<string | null>(null);
  readonly erreurListeAdmins = signal<string | null>(null);

  // Champs de l'onglet A : modification du mot de passe
  motDePasseActuel = '';
  nouveauMotDePasse = '';
  confirmerMotDePasse = '';

  // Champs de l'onglet B : création d'un nouvel administrateur
  emailNouvelAdmin = '';
  motDePasseTemporaire = '';

  ngOnInit(): void {
    // Précharger la liste des administrateurs enregistrés dans Firestore
    void this.actualiserListeAdmins();
  }

  // Ferme la modale sur appui de la touche Échap si aucune action n'est en cours
  @HostListener('document:keydown.escape', ['$event'])
  surToucheEchap(evenement: Event): void {
    if (this.actionEnCours()) {
      return;
    }
    evenement.preventDefault();
    this.fermee.emit();
  }

  // Ferme la modale lors d'un clic sur l'arrière-plan sombre
  surClicArrierePlan(evenement: MouseEvent): void {
    if (this.actionEnCours()) {
      return;
    }
    if (evenement.target === evenement.currentTarget) {
      this.fermee.emit();
    }
  }

  tenterFermeture(): void {
    if (!this.actionEnCours()) {
      this.fermee.emit();
    }
  }

  changerOnglet(onglet: OngletFenetreAdmin): void {
    this.ongletActif.set(onglet);
    this.messageErreur.set(null);
    this.messageSucces.set(null);
    if (onglet === 'admins') {
      void this.actualiserListeAdmins();
    }
  }

  basculerAffichageMdpTemp(): void {
    this.afficherMdpTemp.update((v) => !v);
  }

  // Recharge la liste des administrateurs depuis Firestore
  async actualiserListeAdmins(): Promise<void> {
    this.erreurListeAdmins.set(null);
    try {
      await this.serviceAuth.chargerListeAdmins();
    } catch (erreur) {
      const msg = erreur instanceof Error ? erreur.message : String(erreur);
      this.erreurListeAdmins.set(`Impossible de charger les admins : ${msg}`);
    }
  }

  // Étape A : Vérifie les champs puis met à jour le mot de passe Firebase
  async validerChangementMotDePasse(): Promise<void> {
    this.messageErreur.set(null);
    this.messageSucces.set(null);

    // Étape 1 : Contrôler les saisies côté client avant d'appeler Firebase
    if (!this.motDePasseActuel) {
      this.messageErreur.set('Veuillez saisir votre mot de passe actuel.');
      return;
    }
    if (this.nouveauMotDePasse.length < 6) {
      this.messageErreur.set('Le nouveau mot de passe doit contenir au moins 6 caractères.');
      return;
    }
    if (this.nouveauMotDePasse !== this.confirmerMotDePasse) {
      this.messageErreur.set('La confirmation ne correspond pas au nouveau mot de passe.');
      return;
    }

    // Étape 2 : Appeler `ServiceAuth.modifierMotDePasseAdmin` (ré-authentification + updatePassword)
    this.actionEnCours.set(true);
    try {
      await this.serviceAuth.modifierMotDePasseAdmin(
        this.motDePasseActuel,
        this.nouveauMotDePasse
      );
      this.motDePasseActuel = '';
      this.nouveauMotDePasse = '';
      this.confirmerMotDePasse = '';
      this.messageSucces.set('Mot de passe mis à jour avec succès.');
    } catch (erreur) {
      const msg = erreur instanceof Error ? erreur.message : String(erreur);
      this.messageErreur.set(msg);
    } finally {
      this.actionEnCours.set(false);
    }
  }

  // Étape B : Vérifie les champs puis crée un nouvel admin sans déconnecter la session courante
  async validerAjoutAdmin(): Promise<void> {
    this.messageErreur.set(null);
    this.messageSucces.set(null);

    // Étape 1 : Valider l'email et le mot de passe temporaire
    const emailNettoye = this.emailNouvelAdmin.trim();
    if (!emailNettoye || !emailNettoye.includes('@')) {
      this.messageErreur.set('Veuillez saisir une adresse email valide.');
      return;
    }
    if (this.motDePasseTemporaire.length < 6) {
      this.messageErreur.set(
        'Le mot de passe temporaire doit contenir au moins 6 caractères.'
      );
      return;
    }

    // Étape 2 : Créer le compte via l'instance secondaire Firebase Auth et l'enregistrer dans Firestore
    this.actionEnCours.set(true);
    try {
      const cree = await this.serviceAuth.ajouterNouvelAdmin(
        emailNettoye,
        this.motDePasseTemporaire
      );
      this.emailNouvelAdmin = '';
      this.motDePasseTemporaire = '';
      this.messageSucces.set(
        `Administrateur ${cree.email} créé avec succès. Votre session reste active.`
      );
    } catch (erreur) {
      const msg = erreur instanceof Error ? erreur.message : String(erreur);
      this.messageErreur.set(msg);
    } finally {
      this.actionEnCours.set(false);
    }
  }
}
