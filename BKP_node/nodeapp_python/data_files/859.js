859

Mon Oct 04 2021 19:25:34 GMT+0100 (GMT+01:00)

  code-examples  javascript  if (!firebase.apps.length) { firebase.initializeApp({}); }else { firebase.app(); // if already initialized, use that one }  ?

if (!firebase.apps.length) {
    firebase.initializeApp({});
} else {
    firebase.app(); // if already initialized, use that one }

