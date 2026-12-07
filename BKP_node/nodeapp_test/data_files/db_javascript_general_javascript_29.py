==============================
 .map for object javscript  
==============================
var myObject = { 'a': 1, 'b': 2, 'c': 3 };  Object.keys(myObject).map(function(key, index) {   myObject[key] *= 2; });  console.log(myObject); // => { 'a': 2, 'b': 4, 'c': 6 }
  
==============================
29 at  Tue Oct 12 2021 13:26:02 GMT+0100 (GMT+01:00)
==============================
