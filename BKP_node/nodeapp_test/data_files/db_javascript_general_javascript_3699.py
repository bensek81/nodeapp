==============================
 node wait 10 seconds  
==============================
async function init() {   console.log(1);   await sleep(1000);   console.log(2); }  function sleep(ms) {   return new Promise((resolve) => {     setTimeout(resolve, ms);   }); }  // one liner let sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
  
==============================
3699 at  Tue Oct 12 2021 13:32:26 GMT+0100 (GMT+01:00)
==============================
