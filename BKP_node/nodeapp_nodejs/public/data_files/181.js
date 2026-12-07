181

Thu Oct 14 2021 19:40:09 GMT+0000 (temps universel coordonné)

 frameworks  nodejs  firestore return the content of an aarray Nodejs

admin.firestore().collection("User").doc(uid_player_1).collection("User Info").doc("UsernameToken").get().then(queryResult => {

    console.log(queryResult.data());

});

