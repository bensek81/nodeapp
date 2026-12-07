1220

Mon Oct 04 2021 19:26:27 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript take any number of arguments  ?

function sum() { // "arguments" is an object that can be converted to an Array   const args = Array.from(arguments);   return args.reduce((acc, next) => acc + next); }  sum(1, 2);       // 3 sum(1, 2, 3);    // 6 sum(1, 2, 3, 4); // 10

