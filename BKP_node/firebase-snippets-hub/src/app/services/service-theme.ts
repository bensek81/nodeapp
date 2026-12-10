/**
 * ============================================================================
 * FICHIER : src/app/services/service-theme.ts
 * ----------------------------------------------------------------------------
 * 1. Ce que fait ce fichier :
 *    Gère le thème visuel (sombre ou clair) avec un Signal Angular, applique
 *    l'attribut `data-theme` sur `<html>` et mémorise le choix dans
 *    `localStorage`.
 *
 * 2. Comment il se connecte au reste de l'application :
 *    Injecté dans `ApplicationPrincipale` (`app.ts`) pour afficher et actionner
 *    le bouton Sombre/Clair de la barre supérieure.
 * ============================================================================
 */

import { Injectable, effect, signal } from '@angular/core';

export type ModeTheme = 'dark' | 'light';

const CLE_STOCKAGE_THEME = 'fsh_theme_mode';

@Injectable({ providedIn: 'root' })
export class ServiceTheme {
  // Signal réactif contenant le thème actuel ('dark' ou 'light')
  readonly themeActuel = signal<ModeTheme>(this.lireThemeInitial());

  constructor() {
    // Étape 1 : À chaque changement du Signal, mettre à jour le DOM et localStorage
    effect(() => {
      const mode = this.themeActuel();
      if (typeof document !== 'undefined') {
        document.documentElement.setAttribute('data-theme', mode);
      }
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(CLE_STOCKAGE_THEME, mode);
      }
    });
  }

  // Bascule simplement entre le mode sombre et le mode clair
  basculerTheme(): void {
    if (this.themeActuel() === 'dark') {
      this.themeActuel.set('light');
    } else {
      this.themeActuel.set('dark');
    }
  }

  // Lit la préférence sauvegardée (ou celle du système d'exploitation par défaut)
  private lireThemeInitial(): ModeTheme {
    if (typeof localStorage === 'undefined') {
      return 'dark';
    }
    const valeurSauvegardee = localStorage.getItem(CLE_STOCKAGE_THEME);
    if (valeurSauvegardee === 'light' || valeurSauvegardee === 'dark') {
      return valeurSauvegardee;
    }
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-color-scheme: light)').matches
    ) {
      return 'light';
    }
    return 'dark';
  }
}
