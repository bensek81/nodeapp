==============================
 first n even numbers sum javascript  
==============================
// return the sum of the first n even numbers recursively. Assume n > 0  function firstEvenNumbersSum(n) {     if (n === 0) {         return 0;     }     let num = (n * 2);     let sum = num + firstEvenNumbersSum(n-1)     return sum; } 
  
==============================
1231 at  Tue Oct 12 2021 13:28:13 GMT+0100 (GMT+01:00)
==============================
