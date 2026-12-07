==============================
 javascript recursive fibonacci  
==============================
// Recursion way to return Fibonacci numbers function recursiveFibonacci(n){ 	// base case 	if(n === 0) return 0   	if(n === 1) return 1      	// recursioin base   	return recursiveFibonacci(n - 2) + recursiveFibonacci(n - 1); } recursiveFibonacci(6) // should return 8  //////// and ////////  // Iteration way to return Fibonacci numbers function iterativeFibonacci(n) {   if (n === 0) return 0;   if (n === 1) return 1;    let previous = 0;   let current = 1;   for (let i = n; i > 1; i--) {     let next = previous + current;     previous = current;     current = next;   }   return current; }  iterativeFibonacci(6) // should return 8  
function fibonacci(n) {     if (n < 2){         return 1;     }else{         return fibonacci(n-2) + fibonacci(n-1);     } }  console.log(fibonacci(7)); //Returns 21 
// number fibonnaci to array format function fibonacci(nums) {      let fib = [0, 1];   let data = [];      for(let i = 2; i <= nums; i++) {     fib[i] = fib[i - 1] + fib[i - 2];      data.push(fib[i]);   }      return data; }
var fib = function(n) {   if (n === 1) {     return [0, 1];   } else {     var arr = fib(n - 1);     arr.push(arr[arr.length - 1] + arr[arr.length - 2]);     return arr;   } };  console.log(fib(8));
// Implement a method that finds the sum of the first n // fibonacci numbers recursively. Assume n > 0  function fibsSum(n) {     if ( n === 1 ) {         return 1;     }     if (n === 2 ) {         return 2;     }     let sum = fibsSum(n-1) + n;     return sum; }
var fib = function(n) {   if (n === 1) {     return [0, 1];   } else {     var arr = fib(n - 1);     arr.push(arr[arr.length - 1] + arr[arr.length - 2]);     return arr;   } };  console.log(fib(2));
  
==============================
2519 at  Tue Oct 12 2021 13:30:25 GMT+0100 (GMT+01:00)
==============================
