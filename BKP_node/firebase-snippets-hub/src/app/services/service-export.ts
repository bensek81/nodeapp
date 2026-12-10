/**
 * ============================================================================
 * FICHIER : src/app/services/service-export.ts
 * ----------------------------------------------------------------------------
 * 1. Ce que fait ce fichier :
 *    Remplace l'ancien dossier serveur `data_files/` en générant directement
 *    dans le navigateur les fichiers `.js` ou `.txt` à télécharger (à l'unité
 *    ou par lot), avec embellissement automatique du code via `js-beautify`.
 *
 * 2. Comment il se connecte au reste de l'application :
 *    Injecté dans `PageAccueilHub` et `ComposantFenetreSnippet` pour déclencher
 *    les téléchargements instantanés via `Blob` URL.
 * ============================================================================
 */

import { Injectable } from '@angular/core';
import { css_beautify, html_beautify, js_beautify } from 'js-beautify';
import { Snippet } from '../modeles/snippet.modele';

export type FormatExport = 'js' | 'txt';

@Injectable({ providedIn: 'root' })
export class ServiceExport {
  // Formate et indente le code selon son langage avant export
  embellirCode(codeBrut: string, categorie: string): string {
    if (!codeBrut) {
      return '';
    }
    try {
      if (categorie === 'css') {
        return css_beautify(codeBrut, { indent_size: 2 });
      }
      if (categorie === 'html' || categorie === 'tryit') {
        return html_beautify(codeBrut, { indent_size: 2 });
      }
      if (
        categorie === 'javascript' ||
        categorie === 'node' ||
        categorie === 'express' ||
        categorie === 'react' ||
        categorie === 'jquery' ||
        categorie === 'test'
      ) {
        return js_beautify(codeBrut, { indent_size: 2 });
      }
      return codeBrut;
    } catch {
      return codeBrut;
    }
  }

  // Construit le contenu texte complet au même format que les anciens fichiers `data_files/`
  formaterContenuFichier(snippet: Snippet): string {
    const etiquetteId = snippet.legacyId ? String(snippet.legacyId) : snippet.id;
    const etiquetteDate = snippet.createdAt.toISOString();
    const codeFormate = this.embellirCode(snippet.description, snippet.category);
    const lienTexte = snippet.link || 'N/A';

    return [etiquetteId, etiquetteDate, snippet.title, codeFormate, lienTexte].join(
      '\n\n'
    );
  }

  // Télécharge un seul snippet au format `.js` ou `.txt`
  telechargerFichierCode(snippet: Snippet, format: FormatExport = 'js'): void {
    const contenu = this.formaterContenuFichier(snippet);
    const etiquetteId = snippet.legacyId ? String(snippet.legacyId) : snippet.id;
    const nomFichier = `${snippet.category}_${etiquetteId}.${format}`;
    this.declencherTelechargementBlob(contenu, nomFichier, 'text/plain;charset=utf-8');
  }

  // Exporte en une seule fois toute la liste filtrée des résultats actuels
  telechargerLotSnippets(
    listeSnippets: readonly Snippet[],
    categorie: string,
    format: FormatExport = 'txt'
  ): void {
    if (listeSnippets.length === 0) {
      return;
    }
    const separateur = '\n' + '='.repeat(80) + '\n\n';
    const contenu = listeSnippets
      .map((item) => this.formaterContenuFichier(item))
      .join(separateur);
    const dateJour = new Date().toISOString().slice(0, 10);
    const nomFichier = `${categorie}_snippets_${listeSnippets.length}_${dateJour}.${format}`;
    this.declencherTelechargementBlob(contenu, nomFichier, 'text/plain;charset=utf-8');
  }

  // Crée un lien temporaire vers un Blob en mémoire et simule un clic de téléchargement
  private declencherTelechargementBlob(
    contenu: string,
    nomFichier: string,
    typeMime: string
  ): void {
    const blob = new Blob([contenu], { type: typeMime });
    const urlObjet = URL.createObjectURL(blob);
    const lien = document.createElement('a');
    lien.href = urlObjet;
    lien.download = nomFichier;
    lien.style.display = 'none';
    document.body.appendChild(lien);
    lien.click();
    document.body.removeChild(lien);

    // Libérer la mémoire du navigateur juste après le téléchargement
    setTimeout(() => URL.revokeObjectURL(urlObjet), 1000);
  }
}
