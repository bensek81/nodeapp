/**
 * ============================================================================
 * FICHIER : src/app/composants/dialogue-confirmation/dialogue-confirmation.composant.ts
 * ----------------------------------------------------------------------------
 * 1. Ce que fait ce fichier :
 *    Affiche une boîte de dialogue modale personnalisée pour confirmer une
 *    suppression (au lieu d'utiliser `window.confirm` natif). Supporte la
 *    fermeture par croix `✕`, touche `Échap` et clic sur l'arrière-plan.
 *
 * 2. Comment il se connecte au reste de l'application :
 *    Utilisé par `PageAccueilHub`, `PageLiens` et `PageFichiers` avant toute
 *    suppression définitive dans Firestore ou Firebase Storage.
 * ============================================================================
 */

import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  input,
  output,
} from '@angular/core';

@Component({
  selector: 'app-dialogue-confirmation',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="confirm-backdrop" (click)="surClicArrierePlan($event)">
      <div
        class="confirm-panel"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
        aria-describedby="confirm-dialog-desc"
      >
        <header class="confirm-header">
          <h2 id="confirm-dialog-title">{{ titre() }}</h2>
          <button
            type="button"
            class="icon-btn"
            (click)="annuler()"
            [disabled]="enCours()"
            aria-label="Fermer la fenêtre de confirmation"
          >
            ✕
          </button>
        </header>

        <div class="confirm-body">
          <p id="confirm-dialog-desc">{{ message() }}</p>
        </div>

        <footer class="confirm-footer">
          <button
            type="button"
            class="btn btn-ghost"
            (click)="annuler()"
            [disabled]="enCours()"
          >
            {{ texteAnnuler() }}
          </button>
          <button
            type="button"
            class="btn btn-danger"
            (click)="confirme.emit()"
            [disabled]="enCours()"
          >
            @if (enCours()) {
              Suppression...
            } @else {
              {{ texteConfirmer() }}
            }
          </button>
        </footer>
      </div>
    </div>
  `,
  styles: [
    `
      .confirm-backdrop {
        position: fixed;
        inset: 0;
        background: rgba(5, 8, 16, 0.72);
        backdrop-filter: blur(4px);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 1rem;
        z-index: 1100;
      }
      .confirm-panel {
        width: min(440px, 100%);
        background: var(--surface);
        border: 1px solid var(--border-color);
        border-radius: 12px;
        box-shadow: 0 24px 64px rgba(0, 0, 0, 0.45);
        overflow: hidden;
      }
      .confirm-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.75rem;
        padding: 1rem 1.25rem;
        border-bottom: 1px solid var(--border-color);
      }
      .confirm-header h2 {
        margin: 0;
        font-size: 1.05rem;
      }
      .icon-btn {
        border: 1px solid var(--border-color);
        background: transparent;
        color: var(--text-muted);
        border-radius: 6px;
        width: 32px;
        height: 32px;
        cursor: pointer;
      }
      .icon-btn:hover:not(:disabled) {
        color: var(--text-primary);
        border-color: var(--text-muted);
      }
      .confirm-body {
        padding: 1.15rem 1.25rem;
      }
      .confirm-body p {
        margin: 0;
        color: var(--text-muted);
        font-size: 0.92rem;
        line-height: 1.5;
        word-break: break-word;
      }
      .confirm-footer {
        display: flex;
        justify-content: flex-end;
        gap: 0.5rem;
        padding: 0.85rem 1.25rem;
        background: var(--surface-elevated);
        border-top: 1px solid var(--border-color);
      }
      .btn-danger {
        background: var(--danger);
        color: #ffffff;
      }
      .btn-danger:hover:not(:disabled) {
        filter: brightness(1.08);
      }
    `,
  ],
})
export class ComposantDialogueConfirmation {
  readonly titre = input<string>('Confirmer l’action');
  readonly message = input<string>('Voulez-vous vraiment continuer ?');
  readonly texteConfirmer = input<string>('Supprimer');
  readonly texteAnnuler = input<string>('Annuler');
  readonly enCours = input<boolean>(false);

  readonly confirme = output<void>();
  readonly annule = output<void>();

  // Ferme la boîte si l'utilisateur appuie sur Échap (sauf pendant la suppression)
  @HostListener('document:keydown.escape', ['$event'])
  surToucheEchap(evenement: Event): void {
    if (this.enCours()) {
      return;
    }
    evenement.preventDefault();
    this.annule.emit();
  }

  // Ferme uniquement si le clic a eu lieu sur le fond sombre extérieur
  surClicArrierePlan(evenement: MouseEvent): void {
    if (this.enCours()) {
      return;
    }
    if (evenement.target === evenement.currentTarget) {
      this.annule.emit();
    }
  }

  annuler(): void {
    if (!this.enCours()) {
      this.annule.emit();
    }
  }
}
