/**
 * ============================================================================
 * FICHIER : src/app/composants/barre-pagination/barre-pagination.composant.ts
 * ----------------------------------------------------------------------------
 * 1. Ce que fait ce fichier :
 *    Affiche une barre de pagination réutilisable avec la plage d'éléments
 *    affichés ("1–25 sur 4 248") et les boutons « Début, ‹ Précédent,
 *    Page X / Y, Suivant ›, Fin ».
 *
 * 2. Comment il se connecte au reste de l'application :
 *    Affichée deux fois dans `PageAccueilHub` (en haut et en bas de la liste),
 *    parfaitement synchronisée sur les mêmes Signals.
 * ============================================================================
 */

import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
} from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-barre-pagination',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="pager-bar">
      <span class="pager-info">
        Affichage {{ elementDebut() | number }}–{{ elementFin() | number }}
        sur {{ totalConnu() | number }}
        @if (!completementCharge() && !rechercheActive()) {
          ({{ nombreEnCache() | number }} en cache)
        }
      </span>
      <div class="pager-btns">
        <button
          type="button"
          class="btn btn-ghost"
          (click)="choisirPage(1)"
          [disabled]="pageActuelle() <= 1 || occupe()"
          data-testid="pager-first"
        >
          « Début
        </button>
        <button
          type="button"
          class="btn btn-ghost"
          (click)="choisirPage(pageActuelle() - 1)"
          [disabled]="pageActuelle() <= 1 || occupe()"
          data-testid="pager-prev"
        >
          ‹ Précédent
        </button>
        <span class="page-indicator">
          Page {{ pageActuelle() }} / {{ totalPages() }}
        </span>
        <button
          type="button"
          class="btn btn-ghost"
          (click)="choisirPage(pageActuelle() + 1)"
          [disabled]="pageActuelle() >= totalPages() || occupe()"
          data-testid="pager-next"
        >
          Suivant ›
        </button>
        <button
          type="button"
          class="btn btn-ghost"
          (click)="choisirFin()"
          [disabled]="pageActuelle() >= totalPages() || occupe()"
          data-testid="pager-last"
        >
          Fin »
        </button>
      </div>
    </div>
  `,
  styles: [
    `
      .pager-bar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 0.75rem;
        font-size: 0.85rem;
        color: var(--text-muted);
      }
      .pager-btns {
        display: flex;
        align-items: center;
        gap: 0.35rem;
        flex-wrap: wrap;
      }
      .page-indicator {
        padding: 0 0.45rem;
        font-weight: 600;
        color: var(--text-primary);
      }
    `,
  ],
})
export class ComposantBarrePagination {
  // Propriétés d'entrée fournies par `PageAccueilHub`
  readonly elementDebut = input.required<number>();
  readonly elementFin = input.required<number>();
  readonly totalConnu = input.required<number>();
  readonly nombreEnCache = input<number>(0);
  readonly completementCharge = input<boolean>(true);
  readonly rechercheActive = input<boolean>(false);
  readonly pageActuelle = input.required<number>();
  readonly totalPages = input.required<number>();
  readonly occupe = input<boolean>(false);

  // Événements émis vers `PageAccueilHub` quand l'utilisateur clique un bouton
  readonly pageChoisie = output<number>();
  readonly finChoisie = output<void>();

  choisirPage(numeroPage: number): void {
    this.pageChoisie.emit(numeroPage);
  }

  choisirFin(): void {
    this.finChoisie.emit();
  }
}
