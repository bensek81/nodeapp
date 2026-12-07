export interface FirebaseWebConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
}

export const environment: { production: boolean; firebase: FirebaseWebConfig } = {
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
