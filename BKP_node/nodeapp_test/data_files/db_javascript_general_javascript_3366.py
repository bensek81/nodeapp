==============================
 js sleep  
==============================
const sleep = (milliseconds) => {   return new Promise(resolve => setTimeout(resolve, milliseconds)) }  /*Use like so*/  async function timeSensativeAction(){ //must be async func   //do something here   await sleep(5000) //wait 5 seconds   //continue on... }
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));  (async () => {   console.log('1');   await delay(1000);   console.log('2'); })();
// Sync version function sleep(sleepDuration){     var now = new Date().getTime();     while(new Date().getTime() < now + sleepDuration){ /* do nothing */ }  }
function sleep(milliseconds) {   var start = new Date().getTime();   for (var i = 0; i < 1e7; i++) {     if ((new Date().getTime() - start) > milliseconds){       break;     }   } } console.log('First'); sleep(1000); console.log('Second');
// sleep time expects milliseconds function sleep (time) {   return new Promise((resolve) => setTimeout(resolve, time)); }  // Usage! sleep(500).then(() => {     // Do something after the sleep! }); 
const sleep = require('util').promisify(setTimeout);
  
==============================
3366 at  Tue Oct 12 2021 13:31:50 GMT+0100 (GMT+01:00)
==============================
