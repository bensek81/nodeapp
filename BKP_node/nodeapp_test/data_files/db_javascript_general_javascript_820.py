==============================
 convert firestore timnestamp to javascript  
==============================
new Date(firebase.firestore.Timestamp.now().seconds*1000).toLocaleDateString() 
  
==============================
820 at  Tue Oct 12 2021 13:27:27 GMT+0100 (GMT+01:00)
==============================
