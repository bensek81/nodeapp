import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  inject,
  signal,
} from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

function formatAuthError(err: unknown): string {
  const code = (err as { code?: string } | null)?.code ?? '';
  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Invalid email or password. Please check your admin credentials.';
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/too-many-requests':
      return 'Too many failed sign-in attempts. Please wait a moment and try again.';
    case 'auth/network-request-failed':
      return 'Network error while contacting Firebase Auth. Check your connection.';
    default:
      return err instanceof Error ? err.message : 'Login failed.';
  }
}

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      class="login-backdrop"
      (click)="onBackdropClick($event)"
      data-testid="login-backdrop"
    >
      <div
        class="card login-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="login-modal-title"
      >
        <div class="login-top">
          <span class="badge">Admin Access</span>
          <button
            type="button"
            class="icon-btn"
            (click)="dismiss()"
            [disabled]="submitting()"
            aria-label="Close login modal"
            data-testid="login-close-btn"
          >
            ✕
          </button>
        </div>

        <div class="login-head">
          <h1 id="login-modal-title">Sign in to Snippets Hub</h1>
          <p class="muted">
            Public browsing, search, and downloads require no login. Sign in with Firebase
            Email/Password to unlock Admin CRUD and Storage uploads.
          </p>
        </div>

        @if (auth.isAdmin()) {
          <div class="signed-in-box">
            <p>
              Signed in as <strong>{{ auth.user()?.email }}</strong>
            </p>
            <div class="actions">
              <button type="button" class="btn btn-primary" (click)="goHome()">
                Back to Snippets
              </button>
              <button type="button" class="btn btn-secondary" (click)="logout()">
                Sign Out
              </button>
            </div>
          </div>
        } @else {
          <form class="login-form" (ngSubmit)="submit()" novalidate>
            <label>
              <span>Email</span>
              <input
                type="email"
                [(ngModel)]="email"
                name="email"
                required
                [disabled]="submitting()"
                autocomplete="email"
                placeholder="admin@example.com"
              />
            </label>

            <label>
              <span>Password</span>
              <input
                type="password"
                [(ngModel)]="password"
                name="password"
                required
                [disabled]="submitting()"
                autocomplete="current-password"
                placeholder="••••••••"
              />
            </label>

            @if (error()) {
              <p class="error-text" role="alert">{{ error() }}</p>
            }

            <div class="actions">
              <button
                type="button"
                class="btn btn-ghost"
                (click)="dismiss()"
                [disabled]="submitting()"
                data-testid="login-cancel-btn"
              >
                Cancel / Back to Snippets
              </button>
              <button type="submit" class="btn btn-primary" [disabled]="submitting()">
                {{ submitting() ? 'Signing in...' : 'Sign In' }}
              </button>
            </div>
          </form>

          <div class="back-link-row">
            <a routerLink="/" class="back-home-link">← Return to Snippets Hub</a>
          </div>
        }
      </div>
    </section>
  `,
  styles: [
    `
      .login-backdrop {
        position: fixed;
        inset: 0;
        background: rgba(5, 8, 16, 0.72);
        backdrop-filter: blur(4px);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 1rem;
        z-index: 900;
      }
      .login-card {
        width: min(460px, 100%);
        padding: 1.4rem 1.5rem;
        display: flex;
        flex-direction: column;
        gap: 1rem;
        box-shadow: 0 24px 64px rgba(0, 0, 0, 0.45);
      }
      .login-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.75rem;
      }
      .icon-btn {
        border: 1px solid var(--border-color);
        background: transparent;
        color: var(--text-muted);
        border-radius: 6px;
        width: 32px;
        height: 32px;
        cursor: pointer;
        font-size: 0.95rem;
      }
      .icon-btn:hover:not(:disabled) {
        color: var(--text-primary);
        border-color: var(--text-muted);
      }
      .badge {
        display: inline-block;
        font-size: 0.72rem;
        font-weight: 700;
        text-transform: uppercase;
        padding: 0.15rem 0.5rem;
        border-radius: 999px;
        background: var(--accent-soft);
        color: var(--accent);
      }
      h1 {
        margin: 0 0 0.3rem;
        font-size: 1.35rem;
      }
      .muted {
        margin: 0;
        font-size: 0.86rem;
        color: var(--text-muted);
      }
      .login-form {
        display: flex;
        flex-direction: column;
        gap: 0.85rem;
      }
      .login-form label {
        display: flex;
        flex-direction: column;
        gap: 0.35rem;
        font-size: 0.85rem;
        font-weight: 600;
      }
      .login-form input {
        background: var(--input-bg);
        color: var(--text-primary);
        border: 1px solid var(--border-color);
        border-radius: 8px;
        padding: 0.6rem 0.75rem;
        font: inherit;
      }
      .error-text {
        margin: 0;
        color: var(--danger);
        font-size: 0.85rem;
      }
      .signed-in-box {
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
      }
      .actions {
        display: flex;
        gap: 0.6rem;
        flex-wrap: wrap;
        justify-content: flex-end;
      }
      .back-link-row {
        border-top: 1px solid var(--border-color);
        padding-top: 0.75rem;
        font-size: 0.84rem;
      }
      .back-home-link {
        color: var(--accent);
        text-decoration: none;
      }
      .back-home-link:hover {
        text-decoration: underline;
      }
    `,
  ],
})
export class LoginComponent {
  readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly location = inject(Location);

  email = '';
  password = '';
  readonly submitting = signal<boolean>(false);
  readonly error = signal<string | null>(null);

  @HostListener('document:keydown.escape', ['$event'])
  onEscape(event: Event): void {
    if (this.submitting()) return;
    event.preventDefault();
    this.dismiss();
  }

  onBackdropClick(event: MouseEvent): void {
    if (this.submitting()) return;
    if (event.target === event.currentTarget) {
      this.dismiss();
    }
  }

  dismiss(): void {
    if (this.submitting()) return;
    if (typeof window !== 'undefined' && window.history.length > 1) {
      this.location.back();
    } else {
      void this.router.navigateByUrl('/');
    }
  }

  async submit(): Promise<void> {
    this.error.set(null);
    if (!this.email.trim()) {
      this.error.set('Please enter your admin email.');
      return;
    }
    if (!this.password) {
      this.error.set('Please enter your password.');
      return;
    }
    this.submitting.set(true);
    try {
      await this.auth.login(this.email, this.password);
      await this.router.navigateByUrl('/');
    } catch (err) {
      this.error.set(formatAuthError(err));
    } finally {
      this.submitting.set(false);
    }
  }

  async logout(): Promise<void> {
    await this.auth.logout();
  }

  goHome(): void {
    void this.router.navigateByUrl('/');
  }
}
