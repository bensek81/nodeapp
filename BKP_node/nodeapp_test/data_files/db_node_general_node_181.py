==============================
 frameworks  nodejs  firestore return the content of an aarray Nodejs  
==============================
admin.firestore().collection("User").doc(uid_player_1).collection("User Info").doc("UsernameToken").get().then(queryResult =>{

 console.log(queryResult.data());

});
  
==============================
181 at  Thu Oct 14 2021 20:40:09 GMT+0100 (GMT+01:00)
==============================
