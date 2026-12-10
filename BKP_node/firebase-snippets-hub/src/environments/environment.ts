/**
 * ============================================================================
 * FICHIER : src/environments/environment.ts
 * ----------------------------------------------------------------------------
 * 1. Ce que fait ce fichier :
 *    Contient la configuration publique du projet Firebase pour le mode
 *    développement (`ng serve`).
 *
 * 2. Comment il se connecte au reste de l'application :
 *    Importé par `app.config.ts` pour initialiser Firebase App, Auth,
 *    Firestore et Storage au démarrage de l'application Angular.
 * ============================================================================
 */

// Étape 1 : Décrire la forme attendue de l'objet de configuration Firebase Web
export interface ConfigurationFirebaseWeb {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
}

// Étape 2 : Exporter la configuration du projet `code-snippets-hub-67215`
export const environment: { production: boolean; firebase: ConfigurationFirebaseWeb } = {
  production: false,
  firebase: {
    apiKey: 'AIzaSyANMbfTILrYZ1pBnVfKQMyRwOd8CxWr5V8',
    authDomain: 'code-snippets-hub-67215.firebaseapp.com',
    projectId: 'code-snippets-hub-67215',
    storageBucket: 'code-snippets-hub-67215.firebasestorage.app',
    messagingSenderId: '368413095363',
    appId: '1:368413095363:web:08842a3495151d3ed7b976',
  },
};
