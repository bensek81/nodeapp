359

Mon Oct 04 2021 19:24:36 GMT+0100 (GMT+01:00)

  code-examples  javascript  convert firestore timnestamp to javascript  ?

new Date(firebase.firestore.Timestamp.now().seconds * 1000).toLocaleDateString()

