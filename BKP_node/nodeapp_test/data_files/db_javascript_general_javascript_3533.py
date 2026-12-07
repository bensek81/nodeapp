==============================
 map through keys javascript  
==============================
var myObject = { 'a': 1, 'b': 2, 'c': 3 };  Object.keys(myObject).map(function(key, index) {   myObject[key] *= 2; });  console.log(myObject); // => { 'a': 2, 'b': 4, 'c': 6 }
var myObject = { 'a': 1, 'b': 2, 'c': 3 };  for (var key in myObject) {   if (myObject.hasOwnProperty(key)) {     myObject[key] *= 2;   } }  console.log(myObject); // { 'a': 2, 'b': 4, 'c': 6 }
  
==============================
3533 at  Tue Oct 12 2021 13:32:09 GMT+0100 (GMT+01:00)
==============================
