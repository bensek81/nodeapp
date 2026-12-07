==============================
 display all properties of object in javascript  
==============================
var showKeys = function(obj){    var keys = [];    for(var key in obj){       keys.push(key.toString() + "\n");    }    console.log("{\n" + keys + "}"); }
  
==============================
1021 at  Tue Oct 12 2021 13:27:48 GMT+0100 (GMT+01:00)
==============================
