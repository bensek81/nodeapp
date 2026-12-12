/**
 * ============================================================================
 * FICHIER : src/app/composants/fenetre-snippet/fenetre-snippet.composant.spec.ts
 * ----------------------------------------------------------------------------
 * 1. Ce que fait ce fichier :
 *    Teste les modes Lecture, Création et Édition de la fenêtre modale
 *    `ComposantFenetreSnippet`, la validation et la fermeture par `Échap`.
 *
 * 2. Comment il se connecte au reste de l'application :
 *    Teste `ComposantFenetreSnippet`.
 * ============================================================================
 */

import { TestBed } from '@angular/core/testing';
import { ComposantFenetreSnippet } from './fenetre-snippet.composant';
import { SaisieSnippet, Snippet } from '../../modeles/snippet.modele';

const SNIPPET_EXEMPLE: Snippet = {
  id: 'cpp_42',
  category: 'cpp',
  legacyId: 42,
  title: 'Hello World en C++',
  description: '#include <iostream>\nint main() { std::cout << "Salut"; }',
  link: 'https://exemple.com/cpp',
  keywords: ['iostream', 'bases'],
  createdAt: new Date('2025-01-01T00:00:00Z'),
};

describe('ComposantFenetreSnippet', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComposantFenetreSnippet],
    }).compileComponents();
  });

  it('affiche les détails en mode lecture et se ferme sur X, Échap et fond', () => {
    const fixture = TestBed.createComponent(ComposantFenetreSnippet);
    fixture.componentRef.setInput('modeFenetre', 'voir');
    fixture.componentRef.setInput('snippet', SNIPPET_EXEMPLE);
    fixture.componentRef.setInput('indiceLangage', 'cpp');
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Hello World en C++');
    expect(el.textContent).toContain('https://exemple.com/cpp');

    let nbFermetures = 0;
    fixture.componentInstance.fermee.subscribe(() => nbFermetures++);

    (el.querySelector('.icon-btn') as HTMLButtonElement).click();
    expect(nbFermetures).toBe(1);

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(nbFermetures).toBe(2);

    (el.querySelector('.modal-backdrop') as HTMLElement).click();
    expect(nbFermetures).toBe(3);
  });

  it('valide les champs vides en mode création et émet les mots-clés normalisés', () => {
    const fixture = TestBed.createComponent(ComposantFenetreSnippet);
    fixture.componentRef.setInput('modeFenetre', 'creer');
    fixture.componentRef.setInput('categorieParDefaut', 'python');
    fixture.detectChanges();

    const saisiesEmises: SaisieSnippet[] = [];
    fixture.componentInstance.enregistre.subscribe((val) => saisiesEmises.push(val));

    fixture.componentInstance.validerFormulaire();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.form-error')?.textContent).toContain(
      'Le titre est obligatoire'
    );
    expect(saisiesEmises.length).toBe(0);

    fixture.componentInstance.champTitre = 'Compréhension de liste';
    fixture.componentInstance.validerFormulaire();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.form-error')?.textContent).toContain(
      'Le code ou la description est obligatoire'
    );
    expect(saisiesEmises.length).toBe(0);

    fixture.componentInstance.champDescription = '[x * 2 for x in range(5)]';
    fixture.componentInstance.champMotsCles = 'list, Boucle, list';
    fixture.componentInstance.champLien = 'chemin/relatif';
    fixture.componentInstance.validerFormulaire();

    expect(saisiesEmises.length).toBe(1);
    expect(saisiesEmises[0]).toEqual({
      category: 'python',
      title: 'Compréhension de liste',
      description: '[x * 2 for x in range(5)]',
      link: 'chemin/relatif',
      keywords: ['list', 'boucle'],
    });
  });

  it('bloque la fermeture Échap et désactive le bouton pendant l’enregistrement', () => {
    const fixture = TestBed.createComponent(ComposantFenetreSnippet);
    fixture.componentRef.setInput('modeFenetre', 'creer');
    fixture.componentRef.setInput('enregistrementEnCours', true);
    fixture.detectChanges();

    let nbFermetures = 0;
    fixture.componentInstance.fermee.subscribe(() => nbFermetures++);

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(nbFermetures).toBe(0);

    const boutonEnvoyer = fixture.nativeElement.querySelector(
      'button[type="submit"]'
    ) as HTMLButtonElement;
    expect(boutonEnvoyer.disabled).toBe(true);
    expect(boutonEnvoyer.textContent).toContain('Enregistrement...');
  });

  it('permet de créer une nouvelle catégorie normalisée depuis le formulaire', () => {
    const fixture = TestBed.createComponent(ComposantFenetreSnippet);
    fixture.componentRef.setInput('modeFenetre', 'creer');
    fixture.componentRef.setInput('categorieParDefaut', 'cpp');
    fixture.detectChanges();

    const comp = fixture.componentInstance;
    const saisiesEmises: SaisieSnippet[] = [];
    comp.enregistre.subscribe((val) => saisiesEmises.push(val));

    // Activer le mode création de catégorie via l'option dédiée
    comp.surChangementSelectCategorie(comp.valeurNouvelleCategorie);
    comp.modeCreationCategorie.set(true);
    comp.champNouvelleCategorie = 'Rust & Cargo';
    comp.champTitre = 'Boucle for en Rust';
    comp.champDescription = 'for i in 0..5 { println!("{}", i); }';
    fixture.detectChanges();

    expect(comp.slugApercu()).toBe('rust-cargo');

    comp.validerFormulaire();
    expect(saisiesEmises.length).toBe(1);
    expect(saisiesEmises[0]).toEqual({
      category: 'rust-cargo',
      categoryDisplayName: 'Rust & Cargo',
      title: 'Boucle for en Rust',
      description: 'for i in 0..5 { println!("{}", i); }',
      link: '',
      keywords: [],
    });
  });
});
