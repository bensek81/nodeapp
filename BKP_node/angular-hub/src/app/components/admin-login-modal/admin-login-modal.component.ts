import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AdminAuthService } from '../../services/admin-auth.service';

@Component({
  selector: 'app-admin-login-modal',
  standalone: true,
  imports: [FormsModule],
  template: `
    @if (adminAuth.showLoginModal()) {
      <div class="modal-backdrop" (click)="adminAuth.closeLoginModal()">
        <div
          class="modal-card"
          role="dialog"
          aria-modal="true"
          aria-labelledby="admin-modal-title"
          (click)="$event.stopPropagation()"
        >
          <div class="modal-head">
            <div>
              <span class="pill-lock">Accès restreint</span>
              <h2 id="admin-modal-title">Connexion Mode Administrateur</h2>
            </div>
            <button type="button" class="btn-icon" aria-label="Fermer" (click)="adminAuth.closeLoginModal()">
              ✕
            </button>
          </div>

          <p class="modal-desc">
            Débloque la section <strong>Administration &amp; Maintenance</strong> (routes critiques, démos brutes et
            documentation des vues non montées dans <code>app.js</code>).
          </p>

          <form class="modal-form" (ngSubmit)="submit()">
            <label>
              <span>Identifiant</span>
              <input
                type="text"
                name="username"
                [(ngModel)]="username"
                autocomplete="username"
                placeholder="admin"
                required
              />
            </label>

            <label>
              <span>Mot de passe</span>
              <input
                type="password"
                name="password"
                [(ngModel)]="password"
                autocomplete="current-password"
                placeholder="••••••••"
                required
              />
            </label>

            @if (adminAuth.loginError()) {
              <div class="error-banner">{{ adminAuth.loginError() }}</div>
            }

            <div class="hint-box">
              Identifiants locaux par défaut : <code>admin</code> / <code>admin123</code>
            </div>

            <div class="modal-actions">
              <button type="button" class="btn-secondary" (click)="adminAuth.closeLoginModal()">Annuler</button>
              <button type="submit" class="btn-primary">Se connecter</button>
            </div>
          </form>
        </div>
      </div>
    }
  `,
  styles: [
    `
      .modal-backdrop {
        position: fixed;
        inset: 0;
        background: rgba(15, 23, 42, 0.55);
        backdrop-filter: blur(4px);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 16px;
        z-index: 1000;
      }
      .modal-card {
        width: 100%;
        max-width: 430px;
        background: var(--surface);
        border: 1px solid var(--border);
        border-radius: 16px;
        padding: 22px;
        box-shadow: 0 24px 48px rgba(15, 23, 42, 0.22);
      }
      .modal-head {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 12px;
      }
      .modal-head h2 {
        margin: 6px 0 0;
        font-size: 18px;
      }
      .pill-lock {
        display: inline-block;
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        padding: 2px 8px;
        border-radius: 999px;
        background: var(--warning-soft);
        color: #92400e;
      }
      .btn-icon {
        border: 1px solid var(--border);
        background: var(--surface-alt);
        border-radius: 8px;
        width: 32px;
        height: 32px;
        color: var(--muted);
      }
      .modal-desc {
        margin: 10px 0 16px;
        color: var(--muted);
        font-size: 13px;
      }
      .modal-form {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      label {
        display: flex;
        flex-direction: column;
        gap: 5px;
        font-weight: 600;
        font-size: 13px;
      }
      input {
        padding: 9px 12px;
        border: 1px solid var(--border);
        border-radius: 8px;
        background: #fff;
      }
      input:focus {
        outline: 2px solid var(--primary-soft);
        border-color: var(--primary);
      }
      .error-banner {
        padding: 8px 10px;
        border-radius: 8px;
        background: var(--danger-soft);
        color: var(--danger);
        font-size: 13px;
        font-weight: 500;
      }
      .hint-box {
        padding: 8px 10px;
        border-radius: 8px;
        background: var(--surface-alt);
        border: 1px dashed var(--border);
        font-size: 12px;
        color: var(--muted);
      }
      .modal-actions {
        display: flex;
        justify-content: flex-end;
        gap: 8px;
        margin-top: 6px;
      }
      .btn-secondary {
        padding: 8px 14px;
        border-radius: 8px;
        border: 1px solid var(--border);
        background: var(--surface);
        color: var(--text);
        font-weight: 500;
      }
      .btn-primary {
        padding: 8px 16px;
        border-radius: 8px;
        border: none;
        background: var(--primary);
        color: #fff;
        font-weight: 600;
      }
      .btn-primary:hover {
        background: var(--primary-hover);
      }
    `
  ]
})
export class AdminLoginModalComponent {
  readonly adminAuth = inject(AdminAuthService);
  username = signal('admin');
  password = signal('');

  submit(): void {
    const ok = this.adminAuth.login(this.username(), this.password());
    if (ok) {
      this.password.set('');
    }
  }
}
