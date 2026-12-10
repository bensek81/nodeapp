/**
 * ============================================================================
 * FICHIER : src/app/pages/fichiers/fichiers.page.ts
 * ----------------------------------------------------------------------------
 * 1. Ce que fait ce fichier :
 *    Page d'administration (`/uploads`) permettant d'envoyer des images ou
 *    fichiers vers Firebase Storage (`/uploads/`), de copier leur lien public
 *    et de les supprimer.
 *
 * 2. Comment il se connecte au reste de l'application :
 *    Protégée par `gardeAdmin` dans `app.routes.ts` ; utilise
 *    `ServiceStockageFichiers` et `ComposantDialogueConfirmation`.
 * ============================================================================
 */

import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ServiceStockageFichiers } from '../../services/service-fichiers';
import { FichierStockage } from '../../modeles/snippet.modele';
import { ComposantDialogueConfirmation } from '../../composants/dialogue-confirmation/dialogue-confirmation.composant';

@Component({
  selector: 'app-fichiers',
  standalone: true,
  imports: [CommonModule, ComposantDialogueConfirmation],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="uploads-page">
      <header class="card page-header">
        <div>
          <h1>Fichiers &amp; Images (Admin)</h1>
          <p class="muted">
            Envoyer des fichiers vers Firebase Storage (<code>/uploads/</code>)
          </p>
        </div>
        <button
          type="button"
          class="btn btn-secondary"
          (click)="serviceFichiers.listerFichiers()"
          [disabled]="serviceFichiers.chargementEnCours()"
        >
          ↻ Actualiser
        </button>
      </header>

      <div class="card upload-box">
        <label
          class="file-drop"
          [class.disabled]="serviceFichiers.progressionEnvoi() !== null"
        >
          <input
            type="file"
            (change)="surSelectionFichier($event)"
            [disabled]="serviceFichiers.progressionEnvoi() !== null"
          />
          <span>Choisissez une image ou un fichier à envoyer (max 10 Mo)</span>
        </label>

        @if (serviceFichiers.progressionEnvoi() !== null) {
          <div class="progress-wrap">
            <div
              class="progress-bar"
              [style.width.%]="serviceFichiers.progressionEnvoi()"
            ></div>
          </div>
          <span class="muted">Envoi en cours : {{ serviceFichiers.progressionEnvoi() }}%</span>
        }

        @if (serviceFichiers.messageErreur()) {
          <div class="error-box" role="alert">
            <p class="error-text">{{ serviceFichiers.messageErreur() }}</p>
            <small class="muted">
              Astuce : si Firebase Storage n'est pas encore initialisé sur ce projet,
              activez Storage dans la console Firebase et déployez <code>storage.rules</code>.
            </small>
          </div>
        }
      </div>

      @if (serviceFichiers.chargementEnCours()) {
        <div class="card empty-box">Chargement des fichiers...</div>
      } @else if (serviceFichiers.listeFichiers().length === 0) {
        <div class="card empty-box">
          Aucun fichier envoyé dans <code>/uploads/</code> pour l'instant.
        </div>
      } @else {
        <div class="files-grid">
          @for (fichier of serviceFichiers.listeFichiers(); track fichier.cheminComplet) {
            <article class="card file-card">
              @if (estUneImage(fichier.nom)) {
                <img
                  [src]="fichier.url"
                  [alt]="fichier.nom"
                  class="thumb"
                  loading="lazy"
                />
              } @else {
                <div class="file-icon">FICHIER</div>
              }
              <div class="file-info">
                <strong class="file-name">{{ fichier.nom }}</strong>
                <div class="file-actions">
                  <button
                    type="button"
                    class="mini-btn"
                    (click)="copierLienFichier(fichier)"
                  >
                    @if (cheminCopie() === fichier.cheminComplet) {
                      ✓ Copié
                    } @else {
                      Copier URL
                    }
                  </button>
                  <a
                    [href]="fichier.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="mini-btn"
                  >
                    Ouvrir
                  </a>
                  <button
                    type="button"
                    class="mini-btn danger"
                    (click)="fichierASupprimer.set(fichier)"
                  >
                    Supprimer
                  </button>
                </div>
              </div>
            </article>
          }
        </div>
      }
    </section>

    @if (fichierASupprimer(); as cible) {
      <app-dialogue-confirmation
        titre="Supprimer le fichier"
        [message]="'Voulez-vous vraiment supprimer ' + cible.nom + ' de Firebase Storage ?'"
        texteConfirmer="Supprimer le fichier"
        [enCours]="suppressionEnCours()"
        (confirme)="confirmerSuppressionFichier()"
        (annule)="fichierASupprimer.set(null)"
      />
    }
  `,
  styles: [
    `
      .uploads-page {
        display: flex;
        flex-direction: column;
        gap: 1rem;
      }
      .page-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 1.15rem 1.25rem;
      }
      .page-header h1 {
        margin: 0;
        font-size: 1.35rem;
      }
      .muted {
        margin: 0.25rem 0 0;
        color: var(--text-muted);
        font-size: 0.85rem;
      }
      .upload-box {
        padding: 1.25rem;
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
      }
      .file-drop {
        border: 2px dashed var(--border-color);
        border-radius: 10px;
        padding: 1.5rem;
        text-align: center;
        cursor: pointer;
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        align-items: center;
      }
      .file-drop:hover:not(.disabled) {
        border-color: var(--accent);
      }
      .file-drop.disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
      .progress-wrap {
        width: 100%;
        height: 8px;
        background: var(--surface-elevated);
        border-radius: 999px;
        overflow: hidden;
      }
      .progress-bar {
        height: 100%;
        background: var(--accent);
        transition: width 0.2s ease;
      }
      .files-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
        gap: 0.9rem;
      }
      .file-card {
        overflow: hidden;
        display: flex;
        flex-direction: column;
      }
      .thumb {
        width: 100%;
        height: 150px;
        object-fit: cover;
        background: var(--surface-elevated);
      }
      .file-icon {
        height: 150px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--surface-elevated);
        font-family: var(--font-mono);
        font-weight: 700;
        color: var(--text-muted);
      }
      .file-info {
        padding: 0.85rem;
        display: flex;
        flex-direction: column;
        gap: 0.6rem;
      }
      .file-name {
        font-size: 0.84rem;
        word-break: break-all;
      }
      .file-actions {
        display: flex;
        gap: 0.35rem;
        flex-wrap: wrap;
      }
      .mini-btn {
        border: 1px solid var(--border-color);
        background: var(--surface-elevated);
        color: var(--text-primary);
        padding: 0.25rem 0.5rem;
        border-radius: 6px;
        font-size: 0.75rem;
        cursor: pointer;
        text-decoration: none;
      }
      .mini-btn.danger:hover {
        border-color: var(--danger);
        color: var(--danger);
      }
      .empty-box {
        padding: 2rem;
        text-align: center;
        color: var(--text-muted);
      }
      .error-box {
        padding: 0.75rem;
        border-radius: 8px;
        background: var(--danger-soft);
        border: 1px solid var(--danger);
        display: flex;
        flex-direction: column;
        gap: 0.35rem;
      }
      .error-text {
        color: var(--danger);
        margin: 0;
        font-size: 0.85rem;
      }
    `,
  ],
})
export class PageFichiers implements OnInit {
  readonly serviceFichiers = inject(ServiceStockageFichiers);
  readonly cheminCopie = signal<string | null>(null);
  readonly fichierASupprimer = signal<FichierStockage | null>(null);
  readonly suppressionEnCours = signal<boolean>(false);

  ngOnInit(): void {
    void this.serviceFichiers.listerFichiers();
  }

  async surSelectionFichier(evenement: Event): Promise<void> {
    const champ = evenement.target as HTMLInputElement;
    const fichier = champ.files?.[0];
    if (!fichier) {
      return;
    }
    try {
      await this.serviceFichiers.envoyerFichier(fichier);
    } finally {
      champ.value = '';
    }
  }

  estUneImage(nomFichier: string): boolean {
    return /\.(png|jpe?g|gif|webp|svg)$/i.test(nomFichier);
  }

  async copierLienFichier(fichier: FichierStockage): Promise<void> {
    await navigator.clipboard.writeText(fichier.url);
    this.cheminCopie.set(fichier.cheminComplet);
    setTimeout(() => this.cheminCopie.set(null), 1800);
  }

  async confirmerSuppressionFichier(): Promise<void> {
    const cible = this.fichierASupprimer();
    if (!cible) {
      return;
    }
    this.suppressionEnCours.set(true);
    try {
      await this.serviceFichiers.supprimerFichier(cible);
      this.fichierASupprimer.set(null);
    } finally {
      this.suppressionEnCours.set(false);
    }
  }
}
