==============================
 how to convert string to int a array in javascript  
==============================
var a = "1,2,3,4";  var b = a.split(',').map(function(item) {     return parseInt(item, 10); });
  
==============================
1604 at  Tue Oct 12 2021 13:28:51 GMT+0100 (GMT+01:00)
==============================
