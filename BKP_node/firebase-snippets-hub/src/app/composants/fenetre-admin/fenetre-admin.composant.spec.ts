/**
 * ============================================================================
 * FICHIER : src/app/composants/fenetre-admin/fenetre-admin.composant.spec.ts
 * ----------------------------------------------------------------------------
 * 1. Ce que fait ce fichier :
 *    Teste la fenêtre modale `ComposantFenetreAdmin` : fermeture (X, Échap,
 *    fond), validation du formulaire de mot de passe et appel à `ServiceAuth`
 *    pour la création d'un nouvel administrateur.
 *
 * 2. Comment il se connecte au reste de l'application :
 *    Exécuté par `ng test` (Vitest) avec un double de `ServiceAuth`.
 * ============================================================================
 */

import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ComposantFenetreAdmin } from './fenetre-admin.composant';
import { ServiceAuth } from '../../services/service-auth';
import { AdminEnregistre } from '../../modeles/snippet.modele';

describe('ComposantFenetreAdmin', () => {
  let appelModifMdp: Array<{ actuel: string; nouveau: string }>;
  let appelAjoutAdmin: Array<{ email: string; mdp: string }>;

  beforeEach(async () => {
    appelModifMdp = [];
    appelAjoutAdmin = [];

    const serviceAuthSimule = {
      utilisateurConnecte: signal({ email: 'admin@hub.test' }),
      listeAdmins: signal<AdminEnregistre[]>([]),
      chargementAdmins: signal(false),
      chargerListeAdmins: async () => undefined,
      modifierMotDePasseAdmin: async (actuel: string, nouveau: string) => {
        appelModifMdp.push({ actuel, nouveau });
      },
      ajouterNouvelAdmin: async (email: string, mdp: string): Promise<AdminEnregistre> => {
        appelAjoutAdmin.push({ email, mdp });
        return {
          uid: 'uid-nouveau',
          email,
          createdAt: new Date(),
          createdBy: 'admin@hub.test',
        };
      },
    };

    await TestBed.configureTestingModule({
      imports: [ComposantFenetreAdmin],
      providers: [{ provide: ServiceAuth, useValue: serviceAuthSimule }],
    }).compileComponents();
  });

  it('se ferme avec le bouton X, la touche Échap et le clic sur le fond', () => {
    const fixture = TestBed.createComponent(ComposantFenetreAdmin);
    fixture.detectChanges();

    let nbFermetures = 0;
    fixture.componentInstance.fermee.subscribe(() => nbFermetures++);

    const el = fixture.nativeElement as HTMLElement;
    (el.querySelector('[data-testid="admin-modal-close"]') as HTMLButtonElement).click();
    expect(nbFermetures).toBe(1);

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(nbFermetures).toBe(2);

    (el.querySelector('[data-testid="admin-modal-backdrop"]') as HTMLElement).click();
    expect(nbFermetures).toBe(3);
  });

  it('valide la correspondance des mots de passe puis appelle ServiceAuth', async () => {
    const fixture = TestBed.createComponent(ComposantFenetreAdmin);
    fixture.detectChanges();

    const comp = fixture.componentInstance;
    comp.motDePasseActuel = 'ancien123';
    comp.nouveauMotDePasse = 'nouveau123';
    comp.confirmerMotDePasse = 'different123';

    await comp.validerChangementMotDePasse();
    fixture.detectChanges();
    expect(comp.messageErreur()).toContain('ne correspond pas');
    expect(appelModifMdp.length).toBe(0);

    comp.confirmerMotDePasse = 'nouveau123';
    await comp.validerChangementMotDePasse();
    fixture.detectChanges();

    expect(appelModifMdp).toEqual([{ actuel: 'ancien123', nouveau: 'nouveau123' }]);
    expect(comp.messageSucces()).toContain('Mot de passe mis à jour avec succès');
  });

  it('permet de basculer vers l’onglet Admins et de créer un nouvel administrateur', async () => {
    const fixture = TestBed.createComponent(ComposantFenetreAdmin);
    fixture.detectChanges();

    const comp = fixture.componentInstance;
    comp.changerOnglet('admins');
    fixture.detectChanges();

    comp.emailNouvelAdmin = 'equipe@hub.test';
    comp.motDePasseTemporaire = 'TempPass123!';
    await comp.validerAjoutAdmin();
    fixture.detectChanges();

    expect(appelAjoutAdmin).toEqual([
      { email: 'equipe@hub.test', mdp: 'TempPass123!' },
    ]);
    expect(comp.messageSucces()).toContain('equipe@hub.test');
  });
});
