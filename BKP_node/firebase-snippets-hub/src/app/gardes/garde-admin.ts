/**
 * ============================================================================
 * FICHIER : src/app/gardes/garde-admin.ts
 * ----------------------------------------------------------------------------
 * 1. Ce que fait ce fichier :
 *    Protège les routes réservées à l'administrateur (comme `/uploads`).
 *    Si aucun utilisateur n'est connecté, redirige vers `/login`.
 *
 * 2. Comment il se connecte au reste de l'application :
 *    Déclaré dans `app.routes.ts` sur la propriété `canActivate`.
 * ============================================================================
 */

import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth, authState } from '@angular/fire/auth';
import { map, take } from 'rxjs';

export const gardeAdmin: CanActivateFn = () => {
  const authFirebase = inject(Auth);
  const routeur = inject(Router);

  // Étape 1 : Attendre la première réponse de session Firebase puis autoriser ou rediriger
  return authState(authFirebase).pipe(
    take(1),
    map((utilisateur) => {
      if (utilisateur) {
        return true;
      }
      return routeur.createUrlTree(['/login']);
    })
  );
};
