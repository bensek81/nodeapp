/**
 * ============================================================================
 * FICHIER : src/app/services/service-export.spec.ts
 * ----------------------------------------------------------------------------
 * 1. Ce que fait ce fichier :
 *    Vérifie la mise en forme du code (`embellirCode`), le formatage des
 *    fichiers et le déclenchement des téléchargements Blob dans `ServiceExport`.
 *
 * 2. Comment il se connecte au reste de l'application :
 *    Teste `ServiceExport` utilisé par `PageAccueilHub` et `ComposantFenetreSnippet`.
 * ============================================================================
 */

import { TestBed } from '@angular/core/testing';
import { ServiceExport } from './service-export';
import { Snippet } from '../modeles/snippet.modele';

const EXEMPLE: Snippet = {
  id: 'js_7',
  category: 'javascript',
  legacyId: 7,
  title: 'Fetch JSON',
  description: 'const x=1;function f(){return x;}',
  link: 'https://developer.mozilla.org',
  keywords: ['fetch'],
  createdAt: new Date('2025-03-01T12:00:00Z'),
};

describe('ServiceExport', () => {
  let service: ServiceExport;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ServiceExport);
  });

  it('embellit le code JS et formate le contenu compatible avec data_files', () => {
    const resultat = service.formaterContenuFichier(EXEMPLE);
    expect(resultat).toContain('7');
    expect(resultat).toContain('2025-03-01T12:00:00.000Z');
    expect(resultat).toContain('Fetch JSON');
    expect(resultat).toContain('https://developer.mozilla.org');
    expect(resultat).toContain('const x = 1;');
  });

  it('déclenche le téléchargement Blob à l’unité et par lot', () => {
    const espionCreate = vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:mock');
    const espionRevoke = vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {});
    const espionClic = vi
      .spyOn(HTMLAnchorElement.prototype, 'click')
      .mockImplementation(() => {});

    service.telechargerFichierCode(EXEMPLE, 'js');
    service.telechargerLotSnippets([EXEMPLE], 'javascript', 'txt');

    expect(espionCreate).toHaveBeenCalledTimes(2);
    expect(espionClic).toHaveBeenCalledTimes(2);

    espionCreate.mockRestore();
    espionRevoke.mockRestore();
    espionClic.mockRestore();
  });
});
