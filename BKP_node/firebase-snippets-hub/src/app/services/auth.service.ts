import { Injectable, computed, inject, signal } from '@angular/core';
import {
  Auth,
  User,
  authState,
  signInWithEmailAndPassword,
  signOut,
} from '@angular/fire/auth';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly auth = inject(Auth);

  readonly user = signal<User | null>(null);
  readonly authReady = signal<boolean>(false);
  readonly isAdmin = computed(() => this.user() !== null);

  constructor() {
    authState(this.auth)
      .pipe(takeUntilDestroyed())
      .subscribe((firebaseUser) => {
        this.user.set(firebaseUser);
        this.authReady.set(true);
      });
  }

  async login(email: string, password: string): Promise<User> {
    const credential = await signInWithEmailAndPassword(
      this.auth,
      email.trim(),
      password
    );
    return credential.user;
  }

  async logout(): Promise<void> {
    await signOut(this.auth);
  }
}
