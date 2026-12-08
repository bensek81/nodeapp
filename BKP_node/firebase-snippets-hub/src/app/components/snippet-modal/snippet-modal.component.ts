import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  LEGACY_CATEGORIES,
  Snippet,
  SnippetInput,
} from '../../models/snippet.model';
import { CodeBlockComponent } from '../code-block/code-block.component';
import { ExportFormat, ExportService } from '../../services/export.service';

export type ModalMode = 'view' | 'create' | 'edit';

@Component({
  selector: 'app-snippet-modal',
  standalone: true,
  imports: [CommonModule, FormsModule, CodeBlockComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="modal-backdrop" (click)="onBackdropClick($event)">
      <div
        class="modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="snippet-modal-title"
      >
        <header class="modal-header">
          <div class="header-title-block">
            <span class="badge">{{ headerBadge() }}</span>
            <h2 id="snippet-modal-title">{{ headerTitle() }}</h2>
          </div>
          <button
            type="button"
            class="icon-btn"
            (click)="tryClose()"
            [disabled]="saving()"
            aria-label="Close modal"
          >
            ✕
          </button>
        </header>

        @if (mode() === 'view' && snippet(); as item) {
          <div class="modal-body">
            <div class="meta-row">
              <span><strong>ID:</strong> {{ item.legacyId || item.id }}</span>
              <span><strong>Category:</strong> {{ item.category }}</span>
              <span><strong>Date:</strong> {{ item.createdAt | date: 'medium' }}</span>
            </div>

            @if (item.link) {
              <div class="link-row">
                <strong>Source Link:</strong>
                <a [href]="item.link" target="_blank" rel="noopener noreferrer">{{ item.link }}</a>
              </div>
            }

            @if (item.keywords.length > 0) {
              <div class="tags-row">
                @for (kw of item.keywords; track kw) {
                  <span class="tag">{{ kw }}</span>
                }
              </div>
            }

            <app-code-block
              [code]="item.description"
              [language]="languageHint()"
              [eager]="true"
            />
          </div>

          <footer class="modal-footer">
            <div class="footer-left">
              <button type="button" class="btn btn-secondary" (click)="download('js')">
                Download .js
              </button>
              <button type="button" class="btn btn-secondary" (click)="download('txt')">
                Download .txt
              </button>
            </div>
            <div class="footer-right">
              @if (isAdmin()) {
                <button type="button" class="btn btn-primary" (click)="switchToEdit.emit(item)">
                  Edit Snippet
                </button>
              }
              <button type="button" class="btn btn-ghost" (click)="tryClose()">
                Close
              </button>
            </div>
          </footer>
        } @else {
          <form class="modal-body form-grid" (ngSubmit)="submitForm()">
            <label>
              <span>Category</span>
              <select [(ngModel)]="formCategory" name="category" required [disabled]="saving()">
                @for (cat of categories; track cat.id) {
                  <option [value]="cat.id">{{ cat.label }} ({{ cat.id }})</option>
                }
              </select>
            </label>

            <label>
              <span>Title</span>
              <input
                type="text"
                [(ngModel)]="formTitle"
                name="title"
                required
                [disabled]="saving()"
                placeholder="e.g. Read file line by line in Node.js"
              />
            </label>

            <label>
              <span>Reference Link (optional)</span>
              <input
                type="text"
                [(ngModel)]="formLink"
                name="link"
                [disabled]="saving()"
                placeholder="https://..."
              />
            </label>

            <label>
              <span>Keywords (comma or space separated)</span>
              <input
                type="text"
                [(ngModel)]="formKeywords"
                name="keywords"
                [disabled]="saving()"
                placeholder="stream, readline, async"
              />
            </label>

            <label>
              <span>Code / Description</span>
              <textarea
                [(ngModel)]="formDescription"
                name="description"
                rows="11"
                required
                [disabled]="saving()"
                placeholder="Paste code or snippet notes..."
              ></textarea>
            </label>

            @if (formError()) {
              <p class="form-error" role="alert">{{ formError() }}</p>
            }

            <footer class="modal-footer">
              <span></span>
              <div class="footer-right">
                <button
                  type="button"
                  class="btn btn-ghost"
                  (click)="tryClose()"
                  [disabled]="saving()"
                >
                  Cancel
                </button>
                <button type="submit" class="btn btn-primary" [disabled]="saving()">
                  {{ saving() ? 'Saving...' : mode() === 'create' ? 'Create Snippet' : 'Save Changes' }}
                </button>
              </div>
            </footer>
          </form>
        }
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
        width: min(860px, 100%);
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
      .header-title-block {
        min-width: 0;
      }
      .modal-header h2 {
        margin: 0.35rem 0 0;
        font-size: 1.1rem;
        word-break: break-word;
      }
      .badge {
        display: inline-block;
        font-size: 0.7rem;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        padding: 0.15rem 0.5rem;
        border-radius: 999px;
        background: var(--accent-soft);
        color: var(--accent);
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
      .modal-body {
        padding: 1.25rem;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        gap: 0.9rem;
      }
      .meta-row {
        display: flex;
        flex-wrap: wrap;
        gap: 1rem;
        font-size: 0.85rem;
        color: var(--text-muted);
      }
      .link-row {
        font-size: 0.85rem;
        word-break: break-all;
      }
      .link-row a {
        color: var(--accent);
        margin-left: 0.4rem;
      }
      .tags-row {
        display: flex;
        flex-wrap: wrap;
        gap: 0.4rem;
      }
      .tag {
        font-size: 0.75rem;
        padding: 0.15rem 0.5rem;
        border-radius: 999px;
        background: var(--surface-elevated);
        border: 1px solid var(--border-color);
        color: var(--text-muted);
      }
      .form-grid label {
        display: flex;
        flex-direction: column;
        gap: 0.35rem;
        font-size: 0.85rem;
        font-weight: 500;
      }
      .form-grid input,
      .form-grid select,
      .form-grid textarea {
        background: var(--input-bg);
        color: var(--text-primary);
        border: 1px solid var(--border-color);
        border-radius: 8px;
        padding: 0.55rem 0.75rem;
        font: inherit;
      }
      .form-grid textarea {
        font-family: var(--font-mono);
        font-size: 0.84rem;
      }
      .form-error {
        color: var(--danger);
        font-size: 0.85rem;
        margin: 0;
      }
      .modal-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.75rem;
        padding: 0.9rem 1.25rem;
        border-top: 1px solid var(--border-color);
        background: var(--surface-elevated);
      }
      .footer-left,
      .footer-right {
        display: flex;
        gap: 0.5rem;
        flex-wrap: wrap;
      }
    `,
  ],
})
export class SnippetModalComponent {
  private readonly exportService = inject(ExportService);

  readonly mode = input<ModalMode>('view');
  readonly snippet = input<Snippet | null>(null);
  readonly defaultCategory = input<string>('cpp');
  readonly languageHint = input<string>('cpp');
  readonly isAdmin = input<boolean>(false);
  readonly saving = input<boolean>(false);

  readonly close = output<void>();
  readonly switchToEdit = output<Snippet>();
  readonly save = output<SnippetInput>();

  readonly categories = LEGACY_CATEGORIES;
  readonly formError = signal<string | null>(null);

  formCategory = 'cpp';
  formTitle = '';
  formLink = '';
  formKeywords = '';
  formDescription = '';

  readonly headerBadge = computed(() => {
    const m = this.mode();
    if (m === 'create') return 'New Snippet';
    if (m === 'edit') return 'Edit Snippet';
    return this.snippet()?.category ?? 'Snippet';
  });

  readonly headerTitle = computed(() => {
    const m = this.mode();
    if (m === 'create') return 'Create Code Snippet';
    if (m === 'edit') return `Editing: ${this.snippet()?.title ?? ''}`;
    return this.snippet()?.title || 'Untitled Snippet';
  });

  constructor() {
    effect(() => {
      const m = this.mode();
      const s = this.snippet();
      this.formError.set(null);
      if (m === 'edit' && s) {
        this.formCategory = s.category;
        this.formTitle = s.title;
        this.formLink = s.link;
        this.formKeywords = s.keywords.join(', ');
        this.formDescription = s.description;
      } else if (m === 'create') {
        this.formCategory = this.defaultCategory();
        this.formTitle = '';
        this.formLink = '';
        this.formKeywords = '';
        this.formDescription = '';
      }
    });
  }

  @HostListener('document:keydown.escape', ['$event'])
  onEscape(event: Event): void {
    if (this.saving()) return;
    event.preventDefault();
    this.close.emit();
  }

  onBackdropClick(event: MouseEvent): void {
    if (this.saving()) return;
    if (event.target === event.currentTarget) {
      this.close.emit();
    }
  }

  tryClose(): void {
    if (!this.saving()) {
      this.close.emit();
    }
  }

  download(format: ExportFormat): void {
    const item = this.snippet();
    if (item) {
      this.exportService.downloadSnippet(item, format);
    }
  }

  submitForm(): void {
    if (!this.formTitle.trim()) {
      this.formError.set('Title is required.');
      return;
    }
    if (!this.formDescription.trim()) {
      this.formError.set('Code / Description is required.');
      return;
    }
    const keywords = Array.from(
      new Set(
        this.formKeywords
          .split(/[\s,;]+/)
          .map((k) => k.trim().toLowerCase())
          .filter(Boolean)
      )
    );
    this.save.emit({
      category: this.formCategory,
      title: this.formTitle.trim(),
      description: this.formDescription,
      link: this.formLink.trim(),
      keywords,
    });
  }
}
