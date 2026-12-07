==============================
 Firebase: Firebase App named '[DEFAULT]' already exists (app/duplicate-app).  
==============================
if (!firebase.apps.length) {    firebase.initializeApp({}); }else {    firebase.app(); // if already initialized, use that one } 
if (!firebase.apps.length) {     firebase.initializeApp({}); }
// Config file import * as firebase from "firebase";  const config = {...};  export default !firebase.apps.length ? firebase.initializeApp(config) : firebase.app();  // Other file import firebase from '../firebase'; ... console.log(firebase.name); console.log(firebase.database());
if (!firebase.apps.length) {     firebase.initializeApp(firebaseConfig); }
// Config file import * as firebase from "firebase";  const config = {...};  export default !firebase.apps.length ? firebase.initializeApp(config) : firebase.app();  // Other file import firebase from '../firebase'; ... console.log(firebase.name);
  
==============================
221 at  Mon Oct 11 2021 12:22:19 GMT+0100 (GMT+01:00)
==============================
