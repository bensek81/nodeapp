==============================
 Basic JavaScript: Use Recursion to Create a Countdown  
==============================
function countdown(n){   if (n < 1) {     return [];   } else {     const arr = countdown(n - 1);     arr.unshift(n);     return arr;   } } console.log(countdown(5)); // [5, 4, 3, 2, 1]
  
==============================
45 at  Tue Oct 12 2021 13:26:04 GMT+0100 (GMT+01:00)
==============================
