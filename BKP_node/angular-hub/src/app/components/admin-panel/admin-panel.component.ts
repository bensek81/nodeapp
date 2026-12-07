import { Component, inject, signal } from '@angular/core';
import {
  ADMIN_BROKEN_ROUTES,
  ADMIN_CRITICAL_ROUTES,
  ADMIN_ORPHAN_VIEWS
} from '../../data/projects.data';
import { AdminRouteItem, OrphanViewDoc } from '../../models/hub.models';
import { AdminAuthService } from '../../services/admin-auth.service';
import { ProjectStateService } from '../../services/project-state.service';
import { PreviewPaneComponent } from '../preview-pane/preview-pane.component';

@Component({
  selector: 'app-admin-panel',
  standalone: true,
  imports: [PreviewPaneComponent],
  template: `
    <app-preview-pane />

    <section class="admin-banner">
      <div>
        <span class="admin-badge">Mode Administrateur actif</span>
        <h2>Administration &amp; Maintenance — {{ state.selectedProject().name }}</h2>
        <p>
          Zone réservée : routes à risque de réimportation massive, démos/routes partiellement cassées et inventaire des
          vues non montées dans <code>app.js</code>.
        </p>
      </div>
      <button type="button" class="btn-logout" (click)="adminAuth.logout()">Quitter le mode Admin</button>
    </section>

    <section class="admin-section">
      <h3>1. Routes critiques / dangereuses</h3>
      <div class="cards-grid">
        @for (route of criticalRoutes; track route.id) {
          <article class="admin-card card-critical">
            <div class="card-head">
              <div>
                <h4>{{ route.title }}</h4>
                <code>{{ route.path }}</code>
              </div>
              <span class="sev-badge sev-critical">Critique</span>
            </div>
            <p class="desc">{{ route.description }}</p>
            <div class="warn-box warn-critical">{{ route.warningDetail }}</div>
            <div class="card-actions">
              <button type="button" class="btn-danger" (click)="requestDangerousAction(route, 'preview')">
                Aperçu (avec confirmation)
              </button>
              <button type="button" class="btn-outline" (click)="requestDangerousAction(route, 'tab')">
                Nouvel onglet ↗
              </button>
            </div>
          </article>
        }
      </div>
    </section>

    <section class="admin-section">
      <h3>2. Routes partiellement cassées &amp; démos brutes</h3>
      <div class="cards-grid">
        @for (route of brokenRoutes; track route.id) {
          <article class="admin-card card-warning">
            <div class="card-head">
              <div>
                <h4>{{ route.title }}</h4>
                <code>{{ route.path }}</code>
              </div>
              <span class="sev-badge sev-warning">Avertissement</span>
            </div>
            <p class="desc">{{ route.description }}</p>
            <div class="warn-box warn-warning">{{ route.warningDetail }}</div>
            <div class="card-actions">
              <button type="button" class="btn-primary" (click)="state.openInPreview(route.path, route.title)">
                Aperçu intégré
              </button>
              <a
                class="btn-outline"
                [href]="state.buildFullUrl(route.path)"
                target="_blank"
                rel="noopener noreferrer"
              >
                Nouvel onglet ↗
              </a>
            </div>
          </article>
        }
      </div>
    </section>

    <section class="admin-section">
      <h3>3. Vues orphelines / non montées dans <code>app.js</code> (lecture seule)</h3>
      <div class="table-card">
        <table>
          <thead>
            <tr>
              <th>Fichier EJS</th>
              <th>Catégorie / Statut</th>
              <th>Routeur associé</th>
              <th>Précision technique</th>
            </tr>
          </thead>
          <tbody>
            @for (doc of orphanViews; track doc.file) {
              <tr>
                <td><code>{{ doc.file }}</code></td>
                <td>
                  <span class="status-pill">{{ doc.group }}</span>
                </td>
                <td><code>{{ doc.routers }}</code></td>
                <td>{{ doc.reason }}</td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </section>

    @if (pendingAction(); as pending) {
      <div class="confirm-backdrop" (click)="cancelConfirm()">
        <div class="confirm-card" role="alertdialog" aria-modal="true" (click)="$event.stopPropagation()">
          <span class="sev-badge sev-critical">Confirmation requise</span>
          <h3>Confirmer l’exécution de {{ pending.route.path }} ?</h3>
          <p>
            Vous êtes sur le point d’ouvrir
            <code>{{ state.buildFullUrl(pending.route.path) }}</code> sur
            <strong>{{ state.selectedProject().name }}</strong> (base <code>{{ state.selectedProject().db }}</code>).
          </p>
          <div class="warn-box warn-critical">{{ pending.route.warningDetail }}</div>
          <div class="confirm-actions">
            <button type="button" class="btn-outline" (click)="cancelConfirm()">Annuler</button>
            <button type="button" class="btn-danger" (click)="confirmDangerousAction()">
              Oui, exécuter malgré tout
            </button>
          </div>
        </div>
      </div>
    }
  `,
  styles: [
    `
      .admin-banner {
        background: linear-gradient(135deg, #fff7ed 0%, #fef2f2 100%);
        border: 1px solid #fdba74;
        border-radius: var(--radius);
        padding: 16px 18px;
        margin-bottom: 22px;
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;
        gap: 12px;
      }
      .admin-badge {
        display: inline-block;
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
        padding: 2px 8px;
        border-radius: 999px;
        background: #9a3412;
        color: #fff;
      }
      .admin-banner h2 {
        margin: 6px 0 4px;
        font-size: 18px;
        color: #7c2d12;
      }
      .admin-banner p {
        margin: 0;
        font-size: 13px;
        color: #9a3412;
      }
      .btn-logout {
        padding: 8px 14px;
        border-radius: 8px;
        border: 1px solid #ea580c;
        background: #fff;
        color: #9a3412;
        font-weight: 600;
      }
      .admin-section {
        margin-bottom: 26px;
      }
      .admin-section h3 {
        margin: 0 0 12px;
        font-size: 16px;
      }
      .cards-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
        gap: 14px;
      }
      .admin-card {
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--radius);
        padding: 16px;
        display: flex;
        flex-direction: column;
        gap: 10px;
        box-shadow: var(--shadow-sm);
      }
      .card-critical {
        border-color: #fca5a5;
      }
      .card-warning {
        border-color: #fcd34d;
      }
      .card-head {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 8px;
      }
      .card-head h4 {
        margin: 0 0 4px;
        font-size: 15px;
      }
      .card-head code {
        font-size: 12px;
        background: var(--surface-alt);
        padding: 2px 7px;
        border-radius: 6px;
        border: 1px solid var(--border);
      }
      .sev-badge {
        font-size: 11px;
        font-weight: 700;
        padding: 2px 8px;
        border-radius: 999px;
      }
      .sev-critical {
        background: var(--danger-soft);
        color: var(--danger);
      }
      .sev-warning {
        background: var(--warning-soft);
        color: #92400e;
      }
      .desc {
        margin: 0;
        font-size: 13px;
        color: var(--muted);
      }
      .warn-box {
        padding: 8px 10px;
        border-radius: 8px;
        font-size: 12px;
      }
      .warn-critical {
        background: var(--danger-soft);
        color: #991b1b;
      }
      .warn-warning {
        background: var(--warning-soft);
        color: #92400e;
      }
      .card-actions {
        margin-top: auto;
        display: flex;
        gap: 8px;
      }
      .btn-primary,
      .btn-danger,
      .btn-outline {
        padding: 8px 12px;
        border-radius: 8px;
        font-weight: 600;
        font-size: 12.5px;
        text-decoration: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }
      .btn-primary {
        flex: 1;
        border: none;
        background: var(--primary);
        color: #fff;
      }
      .btn-danger {
        flex: 1;
        border: none;
        background: var(--danger);
        color: #fff;
      }
      .btn-outline {
        border: 1px solid var(--border);
        background: var(--surface-alt);
        color: var(--text);
      }
      .table-card {
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--radius);
        overflow-x: auto;
        box-shadow: var(--shadow-sm);
      }
      table {
        width: 100%;
        border-collapse: collapse;
        font-size: 13px;
      }
      th,
      td {
        text-align: left;
        padding: 11px 14px;
        border-bottom: 1px solid var(--border);
      }
      th {
        background: var(--surface-alt);
        font-weight: 700;
        color: #334155;
      }
      tr:last-child td {
        border-bottom: none;
      }
      .status-pill {
        display: inline-block;
        padding: 2px 8px;
        border-radius: 999px;
        background: #f1f5f9;
        color: #334155;
        font-size: 11.5px;
        font-weight: 600;
      }
      .confirm-backdrop {
        position: fixed;
        inset: 0;
        background: rgba(15, 23, 42, 0.58);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 16px;
        z-index: 1000;
      }
      .confirm-card {
        width: 100%;
        max-width: 460px;
        background: #fff;
        border-radius: 16px;
        padding: 22px;
        border: 1px solid #fca5a5;
        box-shadow: 0 24px 48px rgba(15, 23, 42, 0.25);
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .confirm-card h3 {
        margin: 0;
        font-size: 17px;
      }
      .confirm-card p {
        margin: 0;
        font-size: 13px;
        color: var(--muted);
      }
      .confirm-actions {
        display: flex;
        justify-content: flex-end;
        gap: 8px;
        margin-top: 6px;
      }
    `
  ]
})
export class AdminPanelComponent {
  readonly state = inject(ProjectStateService);
  readonly adminAuth = inject(AdminAuthService);

  readonly criticalRoutes: AdminRouteItem[] = ADMIN_CRITICAL_ROUTES;
  readonly brokenRoutes: AdminRouteItem[] = ADMIN_BROKEN_ROUTES;
  readonly orphanViews: OrphanViewDoc[] = ADMIN_ORPHAN_VIEWS;

  readonly pendingAction = signal<{ route: AdminRouteItem; mode: 'preview' | 'tab' } | null>(null);

  requestDangerousAction(route: AdminRouteItem, mode: 'preview' | 'tab'): void {
    this.pendingAction.set({ route, mode });
  }

  cancelConfirm(): void {
    this.pendingAction.set(null);
  }

  confirmDangerousAction(): void {
    const pending = this.pendingAction();
    if (!pending) return;
    this.pendingAction.set(null);
    if (pending.mode === 'preview') {
      this.state.openInPreview(pending.route.path, pending.route.title);
    } else {
      this.state.openInNewTab(pending.route.path);
    }
  }
}
