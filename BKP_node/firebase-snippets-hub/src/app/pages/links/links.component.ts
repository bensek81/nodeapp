import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  computed,
  inject,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LEGACY_CATEGORIES } from '../../models/snippet.model';
import { SnippetStoreService } from '../../services/snippet-store.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-links',
  standalone: true,
  imports: [CommonModule, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="links-page">
      <header class="card page-header">
        <div>
          <h1>Links Directory</h1>
          <p class="muted">
            Migrated reference URLs &amp; resources ({{ filteredLinks().length }} shown)
          </p>
        </div>
        <button
          type="button"
          class="btn btn-secondary"
          (click)="store.loadLinks(true)"
          [disabled]="store.linksLoading()"
        >
          ↻ Refresh
        </button>
      </header>

      @if (auth.isAdmin()) {
        <form class="card add-form" (ngSubmit)="addLink()">
          <h3>Add Reference Link</h3>
          <div class="form-row">
            <input
              type="text"
              [(ngModel)]="newTitle"
              name="title"
              placeholder="Title"
              required
            />
            <input
              type="url"
              [(ngModel)]="newUrl"
              name="url"
              placeholder="https://example.com"
              required
            />
            <select [(ngModel)]="newCategory" name="category">
              <option value="general">General</option>
              @for (cat of categories; track cat.id) {
                <option [value]="cat.id">{{ cat.label }}</option>
              }
            </select>
          </div>
          <div class="form-row">
            <input
              type="text"
              [(ngModel)]="newDescription"
              name="description"
              placeholder="Optional notes or description"
            />
            <button type="submit" class="btn btn-primary" [disabled]="saving()">
              {{ saving() ? 'Saving...' : '+ Add Link' }}
            </button>
          </div>
          @if (formError()) {
            <p class="error-text">{{ formError() }}</p>
          }
        </form>
      }

      <div class="card filter-bar">
        <input
          type="text"
          [ngModel]="filterText()"
          (ngModelChange)="filterText.set($event)"
          placeholder="Search links by title, URL, or category..."
        />
      </div>

      @if (store.linksLoading()) {
        <div class="card empty-box">Loading links...</div>
      } @else if (filteredLinks().length === 0) {
        <div class="card empty-box">No links found.</div>
      } @else {
        <div class="links-grid">
          @for (item of filteredLinks(); track item.id) {
            <article class="card link-card">
              <div class="link-card-top">
                <span class="cat-badge">{{ item.category }}</span>
                @if (auth.isAdmin()) {
                  <button
                    type="button"
                    class="mini-btn danger"
                    (click)="deleteLink(item.id, item.title)"
                  >
                    Delete
                  </button>
                }
              </div>
              <h3>{{ item.title }}</h3>
              <a [href]="item.url" target="_blank" rel="noopener noreferrer">
                {{ item.url }}
              </a>
              @if (item.description) {
                <p class="desc">{{ item.description }}</p>
              }
            </article>
          }
        </div>
      }
    </section>
  `,
  styles: [
    `
      .links-page {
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
      .add-form {
        padding: 1rem 1.25rem;
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
      }
      .add-form h3 {
        margin: 0;
        font-size: 1rem;
      }
      .form-row {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
        gap: 0.6rem;
      }
      input,
      select {
        background: var(--input-bg);
        color: var(--text-primary);
        border: 1px solid var(--border-color);
        border-radius: 8px;
        padding: 0.55rem 0.75rem;
        font: inherit;
      }
      .filter-bar {
        padding: 0.75rem 1rem;
      }
      .filter-bar input {
        width: 100%;
      }
      .links-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
        gap: 0.85rem;
      }
      .link-card {
        padding: 1rem;
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
      }
      .link-card-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .cat-badge {
        font-family: var(--font-mono);
        font-size: 0.72rem;
        text-transform: uppercase;
        padding: 0.15rem 0.45rem;
        border-radius: 5px;
        background: var(--accent-soft);
        color: var(--accent);
      }
      .link-card h3 {
        margin: 0;
        font-size: 1rem;
      }
      .link-card a {
        color: var(--accent);
        font-size: 0.84rem;
        word-break: break-all;
      }
      .desc {
        margin: 0;
        font-size: 0.84rem;
        color: var(--text-muted);
      }
      .mini-btn {
        border: 1px solid var(--border-color);
        background: var(--surface-elevated);
        color: var(--text-primary);
        padding: 0.22rem 0.5rem;
        border-radius: 6px;
        font-size: 0.75rem;
        cursor: pointer;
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
      .error-text {
        color: var(--danger);
        margin: 0;
        font-size: 0.85rem;
      }
    `,
  ],
})
export class LinksComponent implements OnInit {
  readonly store = inject(SnippetStoreService);
  readonly auth = inject(AuthService);

  readonly categories = LEGACY_CATEGORIES;
  readonly filterText = signal<string>('');
  readonly saving = signal<boolean>(false);
  readonly formError = signal<string | null>(null);

  newTitle = '';
  newUrl = '';
  newCategory = 'general';
  newDescription = '';

  readonly filteredLinks = computed(() => {
    const q = this.filterText().trim().toLowerCase();
    const list = this.store.links();
    if (!q) return list;
    return list.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.url.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
    );
  });

  ngOnInit(): void {
    void this.store.loadLinks();
  }

  async addLink(): Promise<void> {
    this.formError.set(null);
    if (!this.newTitle.trim() || !this.newUrl.trim()) {
      this.formError.set('Title and URL are required.');
      return;
    }
    this.saving.set(true);
    try {
      await this.store.createLink({
        title: this.newTitle,
        url: this.newUrl,
        category: this.newCategory,
        description: this.newDescription,
      });
      this.newTitle = '';
      this.newUrl = '';
      this.newDescription = '';
    } catch (err) {
      this.formError.set(err instanceof Error ? err.message : String(err));
    } finally {
      this.saving.set(false);
    }
  }

  async deleteLink(id: string, title: string): Promise<void> {
    if (!window.confirm(`Delete link "${title}"?`)) return;
    await this.store.deleteLink(id);
  }
}
