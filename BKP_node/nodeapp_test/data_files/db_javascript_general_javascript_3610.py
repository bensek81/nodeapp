==============================
 multiply arrays javascript  
==============================
var sum = 0; for(var i=0; i< arr1.length; i++) {     sum += arr1[i]*arr2[i]; } 
The cause is already known. Here's an alternative - using Array.reduce for your method:  console.log( [1, 2, 3].reduce( (a, b) => a * b ) ); console.log( Array.from( {length: 20} )   .map( (v, i) => i + 1 )   .reduce( (a,b) => a * b )   .toLocaleString());  // for empty arrays, use some initial value const arr = []; if (arr.reduce( (a, b) => a * b, -1 ) === -1) {   console.error(`The given array ${arr} is empty`); }
  
==============================
3610 at  Tue Oct 12 2021 13:32:18 GMT+0100 (GMT+01:00)
==============================
