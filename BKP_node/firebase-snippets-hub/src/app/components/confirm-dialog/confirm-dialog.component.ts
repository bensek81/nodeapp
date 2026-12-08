import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  input,
  output,
} from '@angular/core';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="confirm-backdrop" (click)="onBackdropClick($event)">
      <div
        class="confirm-panel"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
        aria-describedby="confirm-dialog-desc"
      >
        <header class="confirm-header">
          <h2 id="confirm-dialog-title">{{ title() }}</h2>
          <button
            type="button"
            class="icon-btn"
            (click)="onCancel()"
            [disabled]="busy()"
            aria-label="Close confirmation dialog"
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
            (click)="onCancel()"
            [disabled]="busy()"
          >
            {{ cancelLabel() }}
          </button>
          <button
            type="button"
            class="btn btn-danger"
            (click)="confirmed.emit()"
            [disabled]="busy()"
          >
            {{ busy() ? 'Deleting...' : confirmLabel() }}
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
export class ConfirmDialogComponent {
  readonly title = input<string>('Confirm Action');
  readonly message = input<string>('Are you sure?');
  readonly confirmLabel = input<string>('Delete');
  readonly cancelLabel = input<string>('Cancel');
  readonly busy = input<boolean>(false);

  readonly confirmed = output<void>();
  readonly cancelled = output<void>();

  @HostListener('document:keydown.escape', ['$event'])
  onEscape(event: Event): void {
    if (this.busy()) return;
    event.preventDefault();
    this.cancelled.emit();
  }

  onBackdropClick(event: MouseEvent): void {
    if (this.busy()) return;
    if (event.target === event.currentTarget) {
      this.cancelled.emit();
    }
  }

  onCancel(): void {
    if (!this.busy()) {
      this.cancelled.emit();
    }
  }
}
