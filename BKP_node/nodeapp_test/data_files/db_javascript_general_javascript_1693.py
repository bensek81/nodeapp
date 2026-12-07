==============================
 how to get prime numbers in javascript  
==============================
function isPrime(num) {     for (let i = 2; i * i <= num; i++)         if (num % i === 0)           return false;      return num > 1; }
  
==============================
1693 at  Tue Oct 12 2021 13:29:00 GMT+0100 (GMT+01:00)
==============================
