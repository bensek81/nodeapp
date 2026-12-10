/**
 * ============================================================================
 * FICHIER : src/environments/environment.production.ts
 * ----------------------------------------------------------------------------
 * 1. Ce que fait ce fichier :
 *    Contient la configuration Firebase utilisée lors du build de production
 *    (`ng build --configuration production`), grâce à `fileReplacements` dans
 *    `angular.json`.
 *
 * 2. Comment il se connecte au reste de l'application :
 *    Remplace automatiquement `environment.ts` pendant la compilation finale
 *    avant le déploiement sur Firebase Hosting ou Cloudflare Pages.
 * ============================================================================
 */

// Étape 1 : Déclarer l'interface localement pour éviter tout import circulaire
export interface ConfigurationFirebaseWeb {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
}

// Étape 2 : Exporter la configuration de production
export const environment: { production: boolean; firebase: ConfigurationFirebaseWeb } = {
  production: true,
  firebase: {
    apiKey: 'AIzaSyANMbfTILrYZ1pBnVfKQMyRwOd8CxWr5V8',
    authDomain: 'code-snippets-hub-67215.firebaseapp.com',
    projectId: 'code-snippets-hub-67215',
    storageBucket: 'code-snippets-hub-67215.firebasestorage.app',
    messagingSenderId: '368413095363',
    appId: '1:368413095363:web:08842a3495151d3ed7b976',
  },
};
