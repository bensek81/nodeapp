==============================
 settimeout nodejs await  
==============================
function timeout(ms) {     return new Promise(resolve => setTimeout(resolve, ms)); } async function sleep(fn, ...args) {     await timeout(3000);     return fn(...args); } 
  
==============================
4406 at  Tue Oct 12 2021 13:33:36 GMT+0100 (GMT+01:00)
==============================
