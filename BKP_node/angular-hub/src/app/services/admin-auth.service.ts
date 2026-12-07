import { inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';

const SESSION_ADMIN_KEY = 'hub_admin_session';

@Injectable({ providedIn: 'root' })
export class AdminAuthService {
  private readonly router = inject(Router);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);

  readonly isAdmin = signal<boolean>(this.readSession());
  readonly adminUsername = signal<string | null>(this.readSession() ? 'admin' : null);
  readonly showLoginModal = signal<boolean>(false);
  readonly loginError = signal<string | null>(null);
  private pendingRedirect: string | null = null;

  openLoginModal(redirectAfterLogin: string | null = null): void {
    this.pendingRedirect = redirectAfterLogin;
    this.loginError.set(null);
    this.showLoginModal.set(true);
  }

  closeLoginModal(): void {
    this.showLoginModal.set(false);
    this.loginError.set(null);
    this.pendingRedirect = null;
  }

  login(username: string, password: string): boolean {
    const cleanUser = username.trim();
    if (cleanUser === 'admin' && password === 'admin123') {
      this.isAdmin.set(true);
      this.adminUsername.set(cleanUser);
      if (this.isBrowser) {
        sessionStorage.setItem(SESSION_ADMIN_KEY, '1');
      }
      this.showLoginModal.set(false);
      this.loginError.set(null);
      const target = this.pendingRedirect ?? '/admin';
      this.pendingRedirect = null;
      void this.router.navigateByUrl(target);
      return true;
    }

    this.loginError.set('Identifiants invalides (utilisez admin / admin123).');
    return false;
  }

  logout(): void {
    this.isAdmin.set(false);
    this.adminUsername.set(null);
    if (this.isBrowser) {
      sessionStorage.removeItem(SESSION_ADMIN_KEY);
    }
    if (this.router.url.startsWith('/admin')) {
      void this.router.navigateByUrl('/');
    }
  }

  private readSession(): boolean {
    if (!this.isBrowser) return false;
    return sessionStorage.getItem(SESSION_ADMIN_KEY) === '1';
  }
}
