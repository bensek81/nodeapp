==============================
 how to find smallest number in array js  
==============================
const arr = [14, 58, 20, 77, 66, 82, 42, 67, 42, 4] const min = Math.min(...arr) console.log(min)
function sumTwoSmallestNumbers(numbers) {     numbers = numbers.sort((a, b) => {     return a - b; }); };  //this will turn the numbers list into the 2 lowest numbers
Array.min = function( array ){     return Math.min.apply( Math, array ); }; 
  
==============================
1655 at  Tue Oct 12 2021 13:28:56 GMT+0100 (GMT+01:00)
==============================
