/**
 * ============================================================================
 * FICHIER : src/app/app.routes.ts
 * ----------------------------------------------------------------------------
 * 1. Ce que fait ce fichier :
 *    Définit toutes les routes URL de l'application Angular avec chargement
 *    paresseux (`loadComponent`) pour réduire la taille initiale du site.
 *
 * 2. Comment il se connecte au reste de l'application :
 *    Fourni à `provideRouter(routes)` dans `app.config.ts`. Les URLs `/uploads`
 *    sont protégées par `gardeAdmin`.
 * ============================================================================
 */

import { Routes } from '@angular/router';
import { gardeAdmin } from './gardes/garde-admin';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/accueil/accueil.page').then((m) => m.PageAccueilHub),
  },
  {
    path: 'c/:category',
    loadComponent: () =>
      import('./pages/accueil/accueil.page').then((m) => m.PageAccueilHub),
  },
  {
    path: 'links',
    loadComponent: () =>
      import('./pages/liens/liens.page').then((m) => m.PageLiens),
  },
  {
    path: 'uploads',
    canActivate: [gardeAdmin],
    loadComponent: () =>
      import('./pages/fichiers/fichiers.page').then((m) => m.PageFichiers),
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/connexion/connexion.page').then((m) => m.PageConnexion),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
