/**
 * ============================================================================
 * FICHIER : src/app/app.config.ts
 * ----------------------------------------------------------------------------
 * 1. Ce que fait ce fichier :
 *    Configure les services globaux d'Angular et de Firebase au démarrage :
 *    - Le routeur Angular (`provideRouter`).
 *    - Firebase App (`initializeApp`).
 *    - Firebase Auth (`getAuth`).
 *    - Cloud Firestore avec persistance locale IndexedDB multi-onglets
 *      (`persistentLocalCache` + `persistentMultipleTabManager`), pour des
 *      visites répétées instantanées (0ms) et une économie maximale du quota Spark.
 *    - Firebase Storage (`getStorage`).
 *
 * 2. Comment il se connecte au reste de l'application :
 *    Transmis à `bootstrapApplication(App, appConfig)` dans `src/main.ts`.
 * ============================================================================
 */

import { ApplicationConfig, inject, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { FirebaseApp, initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getAuth, provideAuth } from '@angular/fire/auth';
import {
  getFirestore,
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
  provideFirestore,
} from '@angular/fire/firestore';
import { getStorage, provideStorage } from '@angular/fire/storage';
import { routes } from './app.routes';
import { environment } from '../environments/environment';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    provideFirebaseApp(() => initializeApp(environment.firebase)),
    provideAuth(() => getAuth()),
    provideFirestore(() => {
      // Étape 1 : Activer la persistance IndexedDB multi-onglets pour le cache hors-ligne
      const appFirebase = inject(FirebaseApp);
      try {
        return initializeFirestore(appFirebase, {
          localCache: persistentLocalCache({
            tabManager: persistentMultipleTabManager(),
          }),
        });
      } catch {
        // Secours si IndexedDB est bloqué (ex. navigation privée)
        return getFirestore(appFirebase);
      }
    }),
    provideStorage(() => getStorage()),
  ],
};
