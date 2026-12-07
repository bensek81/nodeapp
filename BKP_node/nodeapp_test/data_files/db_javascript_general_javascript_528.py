==============================
 await setTimeout  
==============================
function timeout(ms) {     return new Promise(resolve => setTimeout(resolve, ms)); } async function sleep(fn, ...args) {     await timeout(3000);     return fn(...args); } 
 await new Promise(resolve => setTimeout(resolve, 1000)); 
  
==============================
528 at  Tue Oct 12 2021 13:26:55 GMT+0100 (GMT+01:00)
==============================
