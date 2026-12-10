/**
 * ============================================================================
 * FICHIER : src/app/composants/dialogue-confirmation/dialogue-confirmation.composant.spec.ts
 * ----------------------------------------------------------------------------
 * 1. Ce que fait ce fichier :
 *    Teste la boîte de dialogue de confirmation (boutons, croix, `Échap`, clic
 *    sur le fond et verrouillage pendant l'état `enCours`).
 *
 * 2. Comment il se connecte au reste de l'application :
 *    Teste `ComposantDialogueConfirmation`.
 * ============================================================================
 */

import { TestBed } from '@angular/core/testing';
import { ComposantDialogueConfirmation } from './dialogue-confirmation.composant';

describe('ComposantDialogueConfirmation', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComposantDialogueConfirmation],
    }).compileComponents();
  });

  it('affiche titre/message et émet confirme / annule', () => {
    const fixture = TestBed.createComponent(ComposantDialogueConfirmation);
    fixture.componentRef.setInput('titre', 'Supprimer');
    fixture.componentRef.setInput('message', 'Supprimer ce snippet ?');
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Supprimer');
    expect(el.textContent).toContain('Supprimer ce snippet ?');

    let nbConfirmations = 0;
    let nbAnnulations = 0;
    fixture.componentInstance.confirme.subscribe(() => nbConfirmations++);
    fixture.componentInstance.annule.subscribe(() => nbAnnulations++);

    (el.querySelector('.icon-btn') as HTMLButtonElement).click();
    expect(nbAnnulations).toBe(1);

    (el.querySelector('.btn-ghost') as HTMLButtonElement).click();
    expect(nbAnnulations).toBe(2);

    (el.querySelector('.btn-danger') as HTMLButtonElement).click();
    expect(nbConfirmations).toBe(1);
  });

  it('se ferme avec Échap ou clic sur le fond, et bloque pendant enCours', () => {
    const fixture = TestBed.createComponent(ComposantDialogueConfirmation);
    fixture.detectChanges();

    let nbAnnulations = 0;
    fixture.componentInstance.annule.subscribe(() => nbAnnulations++);

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(nbAnnulations).toBe(1);

    const fond = fixture.nativeElement.querySelector('.confirm-backdrop') as HTMLElement;
    fond.click();
    expect(nbAnnulations).toBe(2);

    fixture.componentRef.setInput('enCours', true);
    fixture.detectChanges();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fond.click();
    expect(nbAnnulations).toBe(2);
    expect((fixture.nativeElement.querySelector('.btn-danger') as HTMLButtonElement).disabled).toBe(true);
  });
});
