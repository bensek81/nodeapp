import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Location } from '@angular/common';
import { provideRouter, Router } from '@angular/router';
import { LoginComponent } from './login.component';
import { AuthService } from '../../services/auth.service';

describe('LoginComponent', () => {
  let mockAuth: {
    isAdmin: ReturnType<typeof signal<boolean>>;
    user: ReturnType<typeof signal<{ email: string } | null>>;
    login: ReturnType<typeof vi.fn>;
    logout: ReturnType<typeof vi.fn>;
  };
  let mockLocation: { back: ReturnType<typeof vi.fn> };

  beforeEach(async () => {
    mockAuth = {
      isAdmin: signal(false),
      user: signal(null),
      login: vi.fn(),
      logout: vi.fn().mockResolvedValue(undefined),
    };
    mockLocation = { back: vi.fn() };

    await TestBed.configureTestingModule({
      imports: [LoginComponent],
      providers: [
        provideRouter([]),
        { provide: AuthService, useValue: mockAuth },
        { provide: Location, useValue: mockLocation },
      ],
    }).compileComponents();
  });

  it('renders close (X), Cancel/Back button, and Return to Snippets link', () => {
    const fixture = TestBed.createComponent(LoginComponent);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('[data-testid="login-close-btn"]')).toBeTruthy();
    expect(el.querySelector('[data-testid="login-cancel-btn"]')?.textContent).toContain(
      'Cancel / Back to Snippets'
    );
    expect(el.querySelector('.back-home-link')?.textContent).toContain('Return to Snippets Hub');
  });

  it('dismisses via X button, Cancel button, backdrop click, and Escape key', () => {
    const fixture = TestBed.createComponent(LoginComponent);
    const router = TestBed.inject(Router);
    const navSpy = vi.spyOn(router, 'navigateByUrl').mockResolvedValue(true);
    fixture.detectChanges();

    const dismissSpy = vi.spyOn(fixture.componentInstance, 'dismiss');
    const el = fixture.nativeElement as HTMLElement;

    (el.querySelector('[data-testid="login-close-btn"]') as HTMLButtonElement).click();
    (el.querySelector('[data-testid="login-cancel-btn"]') as HTMLButtonElement).click();
    (el.querySelector('[data-testid="login-backdrop"]') as HTMLElement).click();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));

    expect(dismissSpy).toHaveBeenCalledTimes(4);
    expect(mockLocation.back.mock.calls.length + navSpy.mock.calls.length).toBeGreaterThan(0);
  });

  it('shows validation error on empty fields and friendly message on invalid credentials', async () => {
    const fixture = TestBed.createComponent(LoginComponent);
    fixture.detectChanges();

    await fixture.componentInstance.submit();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.error-text')?.textContent).toContain(
      'Please enter your admin email'
    );

    mockAuth.login.mockRejectedValueOnce({ code: 'auth/invalid-credential' });
    fixture.componentInstance.email = 'admin@example.com';
    fixture.componentInstance.password = 'wrong';
    await fixture.componentInstance.submit();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.error-text')?.textContent).toContain(
      'Invalid email or password'
    );
  });
});
