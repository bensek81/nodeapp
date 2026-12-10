/**
 * ============================================================================
 * FICHIER : src/main.ts
 * ----------------------------------------------------------------------------
 * 1. Ce que fait ce fichier :
 *    Point d'entrée exécuté en premier dans le navigateur pour démarrer
 *    l'application Angular autonome (`App`) avec sa configuration (`appConfig`).
 *
 * 2. Comment il se connecte au reste de l'application :
 *    Référencé dans `angular.json` sous `architect.build.options.browser`.
 * ============================================================================
 */

import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

// Étape 1 : Démarrer le composant racine dans la balise <app-root>
bootstrapApplication(App, appConfig).catch((erreur) => console.error(erreur));
