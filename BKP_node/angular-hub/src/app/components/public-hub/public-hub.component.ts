import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PUBLIC_ROUTE_CATEGORIES } from '../../data/projects.data';
import { RouteCategory, RouteItem } from '../../models/hub.models';
import { ProjectStateService } from '../../services/project-state.service';
import { PreviewPaneComponent } from '../preview-pane/preview-pane.component';

@Component({
  selector: 'app-public-hub',
  standalone: true,
  imports: [FormsModule, PreviewPaneComponent],
  template: `
    <app-preview-pane />

    <section class="project-banner">
      <div class="banner-main">
        <div class="banner-title-row">
          <h2>{{ state.selectedProject().name }}</h2>
          <span class="tag-db">{{ state.selectedProject().db }}</span>
          <span class="tag-port">Port {{ state.activePort() }}</span>
          <span class="tag-search">Recherche : {{ state.selectedProject().searchPath }}</span>
        </div>
        <p class="banner-note">
          @if (state.selectedProject().note) {
            {{ state.selectedProject().note }}
          } @else {
            Toutes les routes ci-dessous pointent dynamiquement vers
            <code>{{ state.baseUrl() }}</code>.
          }
        </p>
      </div>
      <div class="filter-pills" role="tablist" aria-label="Filtrer par catégorie">
        <button
          type="button"
          class="filter-pill"
          [class.active]="state.selectedCategoryFilter() === 'ALL'"
          (click)="state.selectedCategoryFilter.set('ALL')"
        >
          Toutes (A–F)
        </button>
        @for (cat of categories; track cat.id) {
          <button
            type="button"
            class="filter-pill"
            [class.active]="state.selectedCategoryFilter() === cat.id"
            (click)="state.selectedCategoryFilter.set(cat.id)"
          >
            {{ cat.letter }}
          </button>
        }
      </div>
    </section>

    <div class="categories-stack">
      @for (cat of visibleCategories(); track cat.id) {
        <section class="category-block" [id]="'cat-' + cat.id">
          <header class="category-head">
            <span class="cat-letter" [style.background]="cat.accent">{{ cat.letter }}</span>
            <div>
              <h3>{{ cat.letter }}. {{ cat.title }}</h3>
              <p>{{ cat.subtitle }}</p>
            </div>
          </header>

          <div class="cards-grid">
            @for (item of cat.items; track item.id) {
              @let resolvedPath = resolvePath(item);
              @let fullUrl = state.buildFullUrl(resolvedPath);

              <article class="route-card" [class.card-warn]="item.requiresAuth">
                <div class="card-top">
                  <div class="card-titles">
                    <h4>{{ item.title }}</h4>
                    <code class="path-code">{{ resolvedPath }}</code>
                  </div>
                  <div class="badges-col">
                    <span class="view-chip">{{ item.viewFile }}</span>
                    @if (item.badge) {
                      <span class="meta-chip" [class.meta-chip-warn]="item.requiresAuth">{{ item.badge }}</span>
                    }
                  </div>
                </div>

                <p class="card-desc">{{ item.description }}</p>

                @if (item.searchModes?.length) {
                  <div class="modes-box">
                    <span class="modes-label">4 modes d’affichage (<code>limit_display</code>) :</span>
                    <div class="modes-list">
                      @for (mode of item.searchModes; track mode) {
                        <code class="mode-pill">{{ mode }}</code>
                      }
                    </div>
                  </div>
                }

                @if (item.warningNote) {
                  <div class="session-warning">
                    <strong>Attention session :</strong> {{ item.warningNote }}
                  </div>
                }

                @if (
                  (item.id === 'file-files' || item.id === 'file-checkdata') &&
                  !state.selectedProject().hasFileRouter
                ) {
                  <div class="route-compat-note">
                    Non actif sur <code>{{ state.selectedProject().name }}</code> (routeur <code>/file</code> commenté).
                  </div>
                }
                @if (
                  item.id === 'file-checkdata' &&
                  state.selectedProject().hasFileRouter &&
                  !state.selectedProject().hasCheckData
                ) {
                  <div class="route-compat-note">
                    Route absente sur <code>nodeapp_shell</code> (seul <code>/file/files</code> est monté).
                  </div>
                }

                @if (item.dynamicKind === 'crud-edit') {
                  <div class="inline-input-row">
                    <label>
                      ID à éditer :
                      <input type="number" min="1" [(ngModel)]="crudEditId" class="num-input" />
                    </label>
                  </div>
                }

                @if (item.dynamicKind === 'link-show') {
                  <div class="inline-input-row">
                    <label>
                      ID d’extrait :
                      <input type="number" min="1" [(ngModel)]="linkShowId" class="num-input" />
                    </label>
                  </div>
                }

                @if (item.dynamicKind === 'links-api') {
                  <div class="api-tester">
                    <div class="api-input-row">
                      <input
                        type="text"
                        [(ngModel)]="apiSearchKey"
                        placeholder="Mot-clé (ex: cout)"
                        class="text-input"
                      />
                      <button
                        type="button"
                        class="btn-test-api"
                        [disabled]="apiLoading()"
                        (click)="runApiTest()"
                      >
                        {{ apiLoading() ? 'Test...' : 'Tester API JSON' }}
                      </button>
                    </div>
                    @if (apiResult(); as res) {
                      <div class="api-result" [class.api-result-err]="!res.ok">
                        <div class="api-result-meta">
                          <span>{{ res.ok ? 'HTTP ' + res.status : 'Erreur' }} • {{ res.ms }} ms</span>
                          @if (res.count !== undefined) {
                            <span>{{ res.count }} résultat(s)</span>
                          }
                        </div>
                        <pre>{{ res.body }}</pre>
                      </div>
                    }
                  </div>
                }

                <div class="card-footer">
                  <button
                    type="button"
                    class="btn-preview"
                    (click)="state.openInPreview(resolvedPath, item.title)"
                  >
                    Aperçu intégré
                  </button>
                  <a class="btn-ext" [href]="fullUrl" target="_blank" rel="noopener noreferrer">
                    Nouvel onglet ↗
                  </a>
                </div>
              </article>
            }
          </div>
        </section>
      }
    </div>
  `,
  styles: [
    `
      .project-banner {
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--radius);
        padding: 16px 18px;
        margin-bottom: 22px;
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;
        gap: 14px;
        box-shadow: var(--shadow-sm);
      }
      .banner-title-row {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
      }
      .banner-title-row h2 {
        margin: 0;
        font-size: 18px;
      }
      .tag-db,
      .tag-port,
      .tag-search {
        font-size: 12px;
        font-weight: 600;
        padding: 3px 9px;
        border-radius: 999px;
      }
      .tag-db {
        background: #ecfeff;
        color: #0e7490;
      }
      .tag-port {
        background: var(--primary-soft);
        color: var(--primary);
      }
      .tag-search {
        background: #f3e8ff;
        color: #6d28d9;
      }
      .banner-note {
        margin: 6px 0 0;
        color: var(--muted);
        font-size: 13px;
      }
      .filter-pills {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .filter-pill {
        padding: 6px 11px;
        border-radius: 8px;
        border: 1px solid var(--border);
        background: var(--surface-alt);
        color: var(--text);
        font-weight: 600;
        font-size: 12px;
      }
      .filter-pill.active {
        background: var(--primary);
        border-color: var(--primary);
        color: #fff;
      }
      .categories-stack {
        display: flex;
        flex-direction: column;
        gap: 26px;
      }
      .category-head {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 14px;
      }
      .cat-letter {
        width: 34px;
        height: 34px;
        border-radius: 10px;
        color: #fff;
        font-weight: 800;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .category-head h3 {
        margin: 0;
        font-size: 16px;
      }
      .category-head p {
        margin: 2px 0 0;
        color: var(--muted);
        font-size: 13px;
      }
      .cards-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
        gap: 14px;
      }
      .route-card {
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--radius);
        padding: 16px;
        box-shadow: var(--shadow-sm);
        display: flex;
        flex-direction: column;
        gap: 10px;
        transition: border-color 0.15s ease, box-shadow 0.15s ease;
      }
      .route-card:hover {
        border-color: #cbd5e1;
        box-shadow: var(--shadow-md);
      }
      .card-warn {
        border-color: #fed7aa;
      }
      .card-top {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 10px;
      }
      .card-titles h4 {
        margin: 0 0 4px;
        font-size: 15px;
      }
      .path-code {
        display: inline-block;
        font-size: 12px;
        background: var(--surface-alt);
        border: 1px solid var(--border);
        padding: 2px 7px;
        border-radius: 6px;
        color: var(--primary);
        word-break: break-all;
      }
      .badges-col {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 4px;
        flex-shrink: 0;
      }
      .view-chip {
        font-size: 11px;
        padding: 2px 7px;
        border-radius: 6px;
        background: #f1f5f9;
        color: #334155;
        font-family: Consolas, monospace;
      }
      .meta-chip {
        font-size: 11px;
        font-weight: 700;
        padding: 2px 7px;
        border-radius: 999px;
        background: var(--primary-soft);
        color: var(--primary);
      }
      .meta-chip-warn {
        background: var(--warning-soft);
        color: #92400e;
      }
      .card-desc {
        margin: 0;
        color: var(--muted);
        font-size: 13px;
      }
      .modes-box {
        background: var(--surface-alt);
        border: 1px solid var(--border);
        border-radius: 8px;
        padding: 8px 10px;
        font-size: 12px;
      }
      .modes-label {
        display: block;
        color: var(--muted);
        margin-bottom: 6px;
      }
      .modes-list {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .mode-pill {
        font-size: 11.5px;
        padding: 2px 8px;
        border-radius: 999px;
        background: #fff;
        border: 1px solid var(--border);
        color: var(--text);
      }
      .session-warning,
      .route-compat-note {
        padding: 8px 10px;
        border-radius: 8px;
        font-size: 12px;
      }
      .session-warning {
        background: var(--warning-soft);
        border: 1px solid #fde68a;
        color: #78350f;
      }
      .route-compat-note {
        background: #f1f5f9;
        color: #475569;
      }
      .inline-input-row label {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-size: 12.5px;
        font-weight: 600;
      }
      .num-input {
        width: 92px;
        padding: 5px 8px;
        border: 1px solid var(--border);
        border-radius: 7px;
      }
      .api-tester {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .api-input-row {
        display: flex;
        gap: 6px;
      }
      .text-input {
        flex: 1;
        min-width: 0;
        padding: 6px 9px;
        border: 1px solid var(--border);
        border-radius: 7px;
        font-size: 12.5px;
      }
      .btn-test-api {
        padding: 6px 10px;
        border: none;
        border-radius: 7px;
        background: #0d9488;
        color: #fff;
        font-weight: 600;
        font-size: 12px;
        white-space: nowrap;
      }
      .api-result {
        background: #0f172a;
        color: #e2e8f0;
        border-radius: 8px;
        padding: 8px 10px;
        font-size: 11.5px;
      }
      .api-result-err {
        background: #450a0a;
        color: #fecaca;
      }
      .api-result-meta {
        display: flex;
        justify-content: space-between;
        color: #94a3b8;
        margin-bottom: 4px;
        font-size: 11px;
      }
      .api-result pre {
        margin: 0;
        max-height: 130px;
        overflow: auto;
        white-space: pre-wrap;
        word-break: break-word;
      }
      .card-footer {
        margin-top: auto;
        padding-top: 6px;
        display: flex;
        gap: 8px;
      }
      .btn-preview {
        flex: 1;
        padding: 8px 12px;
        border-radius: 8px;
        border: none;
        background: var(--primary);
        color: #fff;
        font-weight: 600;
        font-size: 12.5px;
      }
      .btn-preview:hover {
        background: var(--primary-hover);
      }
      .btn-ext {
        padding: 8px 11px;
        border-radius: 8px;
        border: 1px solid var(--border);
        background: var(--surface-alt);
        color: var(--text);
        text-decoration: none;
        font-weight: 600;
        font-size: 12.5px;
        white-space: nowrap;
      }
      .btn-ext:hover {
        background: #e2e8f0;
      }
    `
  ]
})
export class PublicHubComponent {
  readonly state = inject(ProjectStateService);
  readonly categories: RouteCategory[] = PUBLIC_ROUTE_CATEGORIES;

  readonly visibleCategories = computed<RouteCategory[]>(() => {
    const filter = this.state.selectedCategoryFilter();
    if (filter === 'ALL') return this.categories;
    return this.categories.filter(c => c.id === filter);
  });

  crudEditId = signal<number>(3);
  linkShowId = signal<number>(3);
  apiSearchKey = signal<string>('cout');
  apiLoading = signal<boolean>(false);
  apiResult = signal<{ ok: boolean; status?: number; ms: number; body: string; count?: number } | null>(null);

  resolvePath(item: RouteItem): string {
    return this.state.resolveRoutePath(item, {
      editId: this.crudEditId(),
      linkId: this.linkShowId(),
      searchKey: this.apiSearchKey()
    });
  }

  async runApiTest(): Promise<void> {
    this.apiLoading.set(true);
    try {
      const res = await this.state.testLinksSearchApi(this.apiSearchKey());
      this.apiResult.set(res);
    } finally {
      this.apiLoading.set(false);
    }
  }
}
