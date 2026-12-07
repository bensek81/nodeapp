==============================
 firebase database check if value exists  
==============================
var ref = firebase.database().ref("users/ada"); ref.once("value")   .then(function(snapshot) {     var a = snapshot.exists();  // true     var b = snapshot.child("name").exists(); // true     var c = snapshot.child("name/first").exists(); // true     var d = snapshot.child("name/middle").exists(); // false   });
  
==============================
1224 at  Tue Oct 12 2021 13:28:12 GMT+0100 (GMT+01:00)
==============================
