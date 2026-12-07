import { Component, inject } from '@angular/core';
import { ProjectStateService } from '../../services/project-state.service';

@Component({
  selector: 'app-preview-pane',
  standalone: true,
  template: `
    @if (state.safePreviewUrl(); as safeUrl) {
      <section class="preview-shell" aria-label="Panneau d'aperçu intégré">
        <div class="preview-toolbar">
          <div class="preview-meta">
            <span class="preview-badge">Aperçu intégré</span>
            <strong class="preview-title">{{ state.activePreviewTitle() }}</strong>
            <code class="preview-url">{{ state.activePreviewUrl() }}</code>
          </div>
          <div class="preview-actions">
            <button type="button" class="tool-btn" (click)="state.reloadPreview()">↻ Recharger</button>
            <a
              class="tool-btn tool-btn-primary"
              [href]="state.activePreviewUrl()"
              target="_blank"
              rel="noopener noreferrer"
            >
              ↗ Ouvrir dans un nouvel onglet
            </a>
            <button type="button" class="tool-btn tool-btn-close" (click)="state.closePreview()">✕ Fermer</button>
          </div>
        </div>

        @if (state.status() === 'offline') {
          <div class="offline-alert">
            <div>
              <strong>Serveur hors ligne sur le port {{ state.activePort() }}.</strong>
              Démarrez MariaDB puis lancez <code>npm start</code> dans
              <code>E:\BKP_node\BKP_node\{{ state.selectedProject().name }}</code>
              @if (state.activePort() !== state.selectedProject().defaultPort) {
                (avec <code>$env:PORT = "{{ state.activePort() }}"</code>)
              }
              .
            </div>
            <button type="button" class="retry-btn" (click)="state.checkProjectStatus()">Re-tester</button>
          </div>
        }

        <div class="iframe-wrap">
          <iframe
            [src]="safeUrl"
            [title]="state.activePreviewTitle()"
            referrerpolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>
    }
  `,
  styles: [
    `
      .preview-shell {
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: var(--radius);
        box-shadow: var(--shadow-md);
        overflow: hidden;
        display: flex;
        flex-direction: column;
        margin-bottom: 22px;
      }
      .preview-toolbar {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;
        gap: 10px;
        padding: 10px 14px;
        background: var(--surface-alt);
        border-bottom: 1px solid var(--border);
      }
      .preview-meta {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        min-width: 0;
      }
      .preview-badge {
        font-size: 11px;
        font-weight: 700;
        padding: 2px 8px;
        border-radius: 999px;
        background: var(--primary-soft);
        color: var(--primary);
      }
      .preview-title {
        font-size: 13px;
      }
      .preview-url {
        font-size: 12px;
        padding: 2px 8px;
        background: #fff;
        border: 1px solid var(--border);
        border-radius: 6px;
        color: var(--muted);
        max-width: 420px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .preview-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .tool-btn {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 6px 11px;
        border-radius: 8px;
        border: 1px solid var(--border);
        background: #fff;
        color: var(--text);
        font-size: 12px;
        font-weight: 600;
        text-decoration: none;
      }
      .tool-btn:hover {
        background: var(--surface-alt);
      }
      .tool-btn-primary {
        background: var(--primary);
        border-color: var(--primary);
        color: #fff;
      }
      .tool-btn-primary:hover {
        background: var(--primary-hover);
      }
      .tool-btn-close {
        color: var(--danger);
      }
      .offline-alert {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: center;
        gap: 10px;
        padding: 10px 14px;
        background: var(--warning-soft);
        border-bottom: 1px solid #fde68a;
        color: #78350f;
        font-size: 12.5px;
      }
      .retry-btn {
        padding: 5px 10px;
        border-radius: 6px;
        border: 1px solid #d97706;
        background: #fff;
        color: #92400e;
        font-weight: 600;
        font-size: 12px;
      }
      .iframe-wrap {
        position: relative;
        width: 100%;
        height: 540px;
        background: #fff;
      }
      iframe {
        width: 100%;
        height: 100%;
        border: 0;
        display: block;
      }
      @media (max-width: 768px) {
        .iframe-wrap {
          height: 420px;
        }
      }
    `
  ]
})
export class PreviewPaneComponent {
  readonly state = inject(ProjectStateService);
}
