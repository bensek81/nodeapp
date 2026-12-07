==============================
 Uncaught TypeError: firebase app  WEBPACK IMPORTED MODULE 4  .default.storage is not a function  
==============================
I faced the same problem. In my case, I needed to include storage module besides Firebase core.  import firebase from 'firebase'; import 'firebase/storage';  // <----  firebase.initializeApp({   ... }); const storageRef = firebase.storage().ref();
  
==============================
282 at  Tue Oct 12 2021 13:26:30 GMT+0100 (GMT+01:00)
==============================
