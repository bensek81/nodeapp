/**
 * ============================================================================
 * FICHIER : src/app/composants/bloc-code/bloc-code.composant.spec.ts
 * ----------------------------------------------------------------------------
 * 1. Ce que fait ce fichier :
 *    Tests unitaires vérifiant le repli automatique des blocs de plus de 30
 *    lignes et le bouton "Afficher tout le code / Réduire".
 *
 * 2. Comment il se connecte au reste de l'application :
 *    Teste `ComposantBlocCode` via Angular TestBed et Vitest.
 * ============================================================================
 */

import { TestBed } from '@angular/core/testing';
import { ComposantBlocCode } from './bloc-code.composant';

describe('ComposantBlocCode', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComposantBlocCode],
    }).compileComponents();
  });

  it('tronque les blocs de plus de 30 lignes en mode compact et bascule affichage complet', () => {
    const codeLong = Array.from(
      { length: 45 },
      (_, i) => `const ligne${i + 1} = ${i + 1};`
    ).join('\n');

    const fixture = TestBed.createComponent(ComposantBlocCode);
    fixture.componentRef.setInput('code', codeLong);
    fixture.componentRef.setInput('langage', 'javascript');
    fixture.componentRef.setInput('modeCompact', true);
    fixture.componentRef.setInput('immediat', true);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(fixture.componentInstance.estRepliable()).toBe(true);
    expect(fixture.componentInstance.texteAffiche().split('\n').length).toBe(30);

    const bouton = element.querySelector('[data-testid="toggle-full-code"]') as HTMLButtonElement;
    expect(bouton.textContent).toContain('Afficher tout le code (45 lignes)');

    bouton.click();
    fixture.detectChanges();

    expect(fixture.componentInstance.estDeplie()).toBe(true);
    expect(fixture.componentInstance.texteAffiche().split('\n').length).toBe(45);
    expect(bouton.textContent).toContain('Réduire');
  });

  it('ne montre pas de bouton de repli pour les petits snippets', () => {
    const fixture = TestBed.createComponent(ComposantBlocCode);
    fixture.componentRef.setInput('code', 'const a = 1;\nconst b = 2;');
    fixture.componentRef.setInput('modeCompact', true);
    fixture.componentRef.setInput('immediat', true);
    fixture.detectChanges();

    expect(fixture.componentInstance.estRepliable()).toBe(false);
    expect(fixture.nativeElement.querySelector('[data-testid="toggle-full-code"]')).toBeNull();
  });
});
