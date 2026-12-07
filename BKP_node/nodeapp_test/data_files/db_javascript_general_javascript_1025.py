==============================
 disregard empty field in array  
==============================
var colors=["red","blue",,null,undefined,,"green"];    //remove null and undefined elements from colors  var realColors = colors.filter(function (e) {return e != null;});  console.log(realColors);
  
==============================
1025 at  Tue Oct 12 2021 13:27:48 GMT+0100 (GMT+01:00)
==============================
