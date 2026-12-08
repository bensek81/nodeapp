import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
} from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pagination-bar',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="pager-bar">
      <span class="pager-info">
        Showing {{ startItem() | number }}–{{ endItem() | number }}
        of {{ totalKnown() | number }}
        @if (!fullyLoaded() && !filtered()) {
          ({{ cachedCount() | number }} cached)
        }
      </span>
      <div class="pager-btns">
        <button
          type="button"
          class="btn btn-ghost"
          (click)="selectPage(1)"
          [disabled]="currentPage() <= 1 || busy()"
          data-testid="pager-first"
        >
          « First
        </button>
        <button
          type="button"
          class="btn btn-ghost"
          (click)="selectPage(currentPage() - 1)"
          [disabled]="currentPage() <= 1 || busy()"
          data-testid="pager-prev"
        >
          ‹ Prev
        </button>
        <span class="page-indicator">
          Page {{ currentPage() }} / {{ totalPages() }}
        </span>
        <button
          type="button"
          class="btn btn-ghost"
          (click)="selectPage(currentPage() + 1)"
          [disabled]="currentPage() >= totalPages() || busy()"
          data-testid="pager-next"
        >
          Next ›
        </button>
        <button
          type="button"
          class="btn btn-ghost"
          (click)="selectLast()"
          [disabled]="currentPage() >= totalPages() || busy()"
          data-testid="pager-last"
        >
          Last »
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
export class PaginationBarComponent {
  readonly startItem = input.required<number>();
  readonly endItem = input.required<number>();
  readonly totalKnown = input.required<number>();
  readonly cachedCount = input<number>(0);
  readonly fullyLoaded = input<boolean>(true);
  readonly filtered = input<boolean>(false);
  readonly currentPage = input.required<number>();
  readonly totalPages = input.required<number>();
  readonly busy = input<boolean>(false);

  readonly pageSelected = output<number>();
  readonly lastSelected = output<void>();

  selectPage(page: number): void {
    this.pageSelected.emit(page);
  }

  selectLast(): void {
    this.lastSelected.emit();
  }
}
