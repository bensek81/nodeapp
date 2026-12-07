==============================
 javascript take any number of arguments  
==============================
function sum() {   // "arguments" is an object that can be converted to an Array   const args = Array.from(arguments);   return args.reduce((acc, next) => acc + next); }  sum(1, 2);       // 3 sum(1, 2, 3);    // 6 sum(1, 2, 3, 4); // 10
  
==============================
2703 at  Tue Oct 12 2021 13:30:43 GMT+0100 (GMT+01:00)
==============================
