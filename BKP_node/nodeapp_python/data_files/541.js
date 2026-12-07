541

Mon Oct 04 2021 19:24:58 GMT+0100 (GMT+01:00)

  code-examples  javascript  first n even numbers sum javascript  ?

// return the sum of the first n even numbers recursively. Assume n > 0  function firstEvenNumbersSum(n) {     if (n === 0) {         return 0;     }     let num = (n * 2);     let sum = num + firstEvenNumbersSum(n-1)     return sum; }

