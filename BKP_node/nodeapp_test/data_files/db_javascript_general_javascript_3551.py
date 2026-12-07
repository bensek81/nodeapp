==============================
 max value in array javascript  
==============================
// For large data, it's better to use reduce. Supose arr has a large data in this case: const arr = [1, 5, 3, 5, 2]; const max = arr.reduce((a, b) => { return Math.max(a, b) });  // For arrays with relatively few elements you can use apply:  const max = Math.max.apply(null, arr);  // or spread operator: const max = Math.max(...arr); 
var arr = [1, 2, 3]; var max = arr.reduce(function(a, b) {   return Math.max(a, b); });
//get min/max value of arrays  function getArrayMax(array){     return Math.max.apply(null, array);  }  function getArrayMin(array){     return Math.min.apply(null, array);  }  var ages=[11, 54, 32, 92];  var maxAge=getArrayMax(ages); //92  var minAge=getArrayMin(ages); //11
let numbers = [4, 13, 27, 0, -5]; // Get max value of an array in Javascript  Math.max.apply(null, numbers); // returns 27 
var values = [3, 5, 6, 1, 4];  var max_value = Math.max(...values); //6 var min_value = Math.min(...values); //1
function getMaxOfArray(numArray) {     return Math.max.apply(null, numArray); }
  
==============================
3551 at  Tue Oct 12 2021 13:32:11 GMT+0100 (GMT+01:00)
==============================
