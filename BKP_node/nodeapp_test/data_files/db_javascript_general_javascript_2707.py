==============================
 javascript time execution  
==============================
var t0 = performance.now();  doSomething();   // <---- The function you're measuring time for   var t1 = performance.now(); console.log("Call to doSomething took " + (t1 - t0) + " milliseconds.");
  
==============================
2707 at  Tue Oct 12 2021 13:30:44 GMT+0100 (GMT+01:00)
==============================
