524

Mon Oct 04 2021 19:24:56 GMT+0100 (GMT+01:00)

  code-examples  javascript  fibonacci sequence in javascript using for loop  ?

let fibonacci = [0, 1]; // set initial conditions  for (let i = 2; i < 10; ++i) {     // add the two previous elements to get the current element     fibonacci[i] = fibonacci[i - 2] + fibonacci[i - 1]; }  console.log(fibonacci); // [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]

