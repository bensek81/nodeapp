==============================
 js wait for time  
==============================
//code before the pause setTimeout(function(){     //do what you need here }, 2000);
function sleep(milliseconds) {   const start = Date.now();   while (Date.now() - start < milliseconds); }  console.log("Hello"); sleep(2000); console.log("World!"); 
function sleep(ms) {   return new Promise(resolve => setTimeout(resolve, ms)); }
function sleep(ms) {   return new Promise(resolve => setTimeout(resolve, ms)); }  console.log("Hello"); sleep(2000).then(() => { console.log("World!"); }); 
timeout(ms) { //pass a time in milliseconds to this function     return new Promise(resolve => setTimeout(resolve, ms));   }
  
==============================
3407 at  Tue Oct 12 2021 13:31:54 GMT+0100 (GMT+01:00)
==============================
