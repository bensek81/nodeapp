/**
 * ============================================================================
 * FICHIER : src/app/composants/barre-pagination/barre-pagination.composant.spec.ts
 * ----------------------------------------------------------------------------
 * 1. Ce que fait ce fichier :
 *    Vérifie l'affichage des plages, la désactivation aux bornes et les
 *    événements émis par `ComposantBarrePagination`.
 *
 * 2. Comment il se connecte au reste de l'application :
 *    Teste `ComposantBarrePagination` utilisé en haut et en bas de `PageAccueilHub`.
 * ============================================================================
 */

import { TestBed } from '@angular/core/testing';
import { ComposantBarrePagination } from './barre-pagination.composant';

describe('ComposantBarrePagination', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComposantBarrePagination],
    }).compileComponents();
  });

  it('affiche la plage, l’indicateur de page et émet pageChoisie / finChoisie', () => {
    const fixture = TestBed.createComponent(ComposantBarrePagination);
    fixture.componentRef.setInput('elementDebut', 26);
    fixture.componentRef.setInput('elementFin', 50);
    fixture.componentRef.setInput('totalConnu', 100);
    fixture.componentRef.setInput('nombreEnCache', 50);
    fixture.componentRef.setInput('completementCharge', false);
    fixture.componentRef.setInput('rechercheActive', false);
    fixture.componentRef.setInput('pageActuelle', 2);
    fixture.componentRef.setInput('totalPages', 4);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Affichage 26–50');
    expect(el.textContent).toContain('sur 100');
    expect(el.textContent).toContain('(50 en cache)');
    expect(el.textContent).toContain('Page 2 / 4');

    const pagesEmises: number[] = [];
    let clicsFin = 0;
    fixture.componentInstance.pageChoisie.subscribe((p) => pagesEmises.push(p));
    fixture.componentInstance.finChoisie.subscribe(() => clicsFin++);

    (el.querySelector('[data-testid="pager-first"]') as HTMLButtonElement).click();
    (el.querySelector('[data-testid="pager-prev"]') as HTMLButtonElement).click();
    (el.querySelector('[data-testid="pager-next"]') as HTMLButtonElement).click();
    (el.querySelector('[data-testid="pager-last"]') as HTMLButtonElement).click();

    expect(pagesEmises).toEqual([1, 1, 3]);
    expect(clicsFin).toBe(1);
  });

  it('désactive Début/Précédent en page 1 et Suivant/Fin à la dernière page', () => {
    const fixture = TestBed.createComponent(ComposantBarrePagination);
    fixture.componentRef.setInput('elementDebut', 1);
    fixture.componentRef.setInput('elementFin', 25);
    fixture.componentRef.setInput('totalConnu', 25);
    fixture.componentRef.setInput('pageActuelle', 1);
    fixture.componentRef.setInput('totalPages', 1);
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect((el.querySelector('[data-testid="pager-first"]') as HTMLButtonElement).disabled).toBe(true);
    expect((el.querySelector('[data-testid="pager-prev"]') as HTMLButtonElement).disabled).toBe(true);
    expect((el.querySelector('[data-testid="pager-next"]') as HTMLButtonElement).disabled).toBe(true);
    expect((el.querySelector('[data-testid="pager-last"]') as HTMLButtonElement).disabled).toBe(true);
  });
});
