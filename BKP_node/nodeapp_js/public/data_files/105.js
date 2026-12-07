105

Tue Oct 12 2021 12:26:10 GMT+0000 (temps universel coordonné)

 Firebase: Firebase App named '[DEFAULT]' already exists (app/duplicate-app).

if (!firebase.apps.length) {
    firebase.initializeApp({});
} else {
    firebase.app(); // if already initialized, use that one } 
    if (!firebase.apps.length) {
        firebase.initializeApp({});
    }
    // Config file import * as firebase from "firebase";  const config = {...};  export default !firebase.apps.length ? firebase.initializeApp(config) : firebase.app();  // Other file import firebase from '../firebase'; ... console.log(firebase.name); console.log(firebase.database());
    if (!firebase.apps.length) {
        firebase.initializeApp(firebaseConfig);
    }
    // Config file import * as firebase from "firebase";  const config = {...};  export default !firebase.apps.length ? firebase.initializeApp(config) : firebase.app();  // Other file import firebase from '../firebase'; ... console.log(firebase.name);

