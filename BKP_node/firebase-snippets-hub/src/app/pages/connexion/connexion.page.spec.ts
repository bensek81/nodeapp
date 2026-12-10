/**
 * ============================================================================
 * FICHIER : src/app/pages/connexion/connexion.page.spec.ts
 * ----------------------------------------------------------------------------
 * 1. Ce que fait ce fichier :
 *    Teste la fenêtre de connexion administrateur (`PageConnexion`), ses 4
 *    moyens de fermeture (croix, bouton Annuler, clic fond, `Échap`) et la
 *    gestion des erreurs d'authentification.
 *
 * 2. Comment il se connecte au reste de l'application :
 *    Teste `PageConnexion` avec un `ServiceAuth` simulé.
 * ============================================================================
 */

import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Location } from '@angular/common';
import { provideRouter, Router } from '@angular/router';
import { PageConnexion } from './connexion.page';
import { ServiceAuth } from '../../services/service-auth';

describe('PageConnexion', () => {
  let fauxServiceAuth: {
    estConnecteAdmin: ReturnType<typeof signal<boolean>>;
    utilisateurConnecte: ReturnType<typeof signal<{ email: string } | null>>;
    seConnecter: ReturnType<typeof vi.fn>;
    seDeconnecter: ReturnType<typeof vi.fn>;
  };
  let fauxHistorique: { back: ReturnType<typeof vi.fn> };

  beforeEach(async () => {
    fauxServiceAuth = {
      estConnecteAdmin: signal(false),
      utilisateurConnecte: signal(null),
      seConnecter: vi.fn(),
      seDeconnecter: vi.fn().mockResolvedValue(undefined),
    };
    fauxHistorique = { back: vi.fn() };

    await TestBed.configureTestingModule({
      imports: [PageConnexion],
      providers: [
        provideRouter([]),
        { provide: ServiceAuth, useValue: fauxServiceAuth },
        { provide: Location, useValue: fauxHistorique },
      ],
    }).compileComponents();
  });

  it('affiche la croix (X), le bouton Annuler/Retour et le lien accueil', () => {
    const fixture = TestBed.createComponent(PageConnexion);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('[data-testid="login-close-btn"]')).toBeTruthy();
    expect(el.querySelector('[data-testid="login-cancel-btn"]')?.textContent).toContain(
      'Annuler / Retour aux snippets'
    );
    expect(el.querySelector('.back-home-link')?.textContent).toContain(
      "Retour à l'accueil Snippets Hub"
    );
  });

  it('se ferme via X, Annuler, clic arrière-plan et touche Échap', () => {
    const fixture = TestBed.createComponent(PageConnexion);
    const routeur = TestBed.inject(Router);
    const espionRouteur = vi.spyOn(routeur, 'navigateByUrl').mockResolvedValue(true);
    fixture.detectChanges();

    const espionFermeture = vi.spyOn(fixture.componentInstance, 'fermerConnexion');
    const el = fixture.nativeElement as HTMLElement;

    (el.querySelector('[data-testid="login-close-btn"]') as HTMLButtonElement).click();
    (el.querySelector('[data-testid="login-cancel-btn"]') as HTMLButtonElement).click();
    (el.querySelector('[data-testid="login-backdrop"]') as HTMLElement).click();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));

    expect(espionFermeture).toHaveBeenCalledTimes(4);
    expect(
      fauxHistorique.back.mock.calls.length + espionRouteur.mock.calls.length
    ).toBeGreaterThan(0);
  });

  it('affiche des messages clairs en cas de champs vides ou mauvais identifiants', async () => {
    const fixture = TestBed.createComponent(PageConnexion);
    fixture.detectChanges();

    await fixture.componentInstance.validerConnexion();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.error-text')?.textContent).toContain(
      'Veuillez saisir votre adresse email'
    );

    fauxServiceAuth.seConnecter.mockRejectedValueOnce({ code: 'auth/invalid-credential' });
    fixture.componentInstance.champEmail = 'admin@exemple.com';
    fixture.componentInstance.champMotDePasse = 'mauvais';
    await fixture.componentInstance.validerConnexion();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.error-text')?.textContent).toContain(
      'Email ou mot de passe incorrect'
    );
  });
});
