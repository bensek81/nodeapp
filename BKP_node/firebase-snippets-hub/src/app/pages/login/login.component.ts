import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="login-wrap">
      <div class="card login-card">
        <div class="login-head">
          <span class="badge">Admin Access</span>
          <h1>Sign in to Snippets Hub</h1>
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
                Go to Snippets Hub
              </button>
              <button type="button" class="btn btn-secondary" (click)="logout()">
                Sign Out
              </button>
            </div>
          </div>
        } @else {
          <form class="login-form" (ngSubmit)="submit()">
            <label>
              <span>Email</span>
              <input
                type="email"
                [(ngModel)]="email"
                name="email"
                required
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
                autocomplete="current-password"
                placeholder="••••••••"
              />
            </label>

            @if (error()) {
              <p class="error-text">{{ error() }}</p>
            }

            <button type="submit" class="btn btn-primary" [disabled]="submitting()">
              {{ submitting() ? 'Signing in...' : 'Sign In' }}
            </button>
          </form>
        }
      </div>
    </section>
  `,
  styles: [
    `
      .login-wrap {
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 2rem 1rem;
      }
      .login-card {
        width: min(440px, 100%);
        padding: 1.5rem;
        display: flex;
        flex-direction: column;
        gap: 1.15rem;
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
        margin: 0.5rem 0 0.25rem;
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
      }
    `,
  ],
})
export class LoginComponent {
  readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  email = '';
  password = '';
  readonly submitting = signal<boolean>(false);
  readonly error = signal<string | null>(null);

  async submit(): Promise<void> {
    this.error.set(null);
    this.submitting.set(true);
    try {
      await this.auth.login(this.email, this.password);
      await this.router.navigateByUrl('/');
    } catch (err) {
      this.error.set(err instanceof Error ? err.message : 'Login failed.');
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
