==============================
 frameworks  nodejs  node js fibonacci series  
==============================
var fib = function(n) {
  if (n === 1) {
    return [0, 1];
  } else {
    var arr = fib(n - 1);
    arr.push(arr[arr.length - 1] + arr[arr.length - 2]);
    return arr;
  }
};

console.log(fib(8));const fibo = (n, memo = {}) => memo[n] || (n <= 2 ? 1 : (memo[n] = fibo(n - 1, memo) + fibo(n - 2, memo)));

// Examples
fibo(6);    // 8  
==============================
523 at  Thu Oct 14 2021 20:40:59 GMT+0100 (GMT+01:00)
==============================
