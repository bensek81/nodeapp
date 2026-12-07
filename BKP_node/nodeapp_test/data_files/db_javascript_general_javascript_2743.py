==============================
 javascript wait 5 sec  
==============================
function stateChange(newState) {     setTimeout(function () {         if (newState == -1) {             alert('VIDEO HAS STOPPED');         }     }, 5000); } 
function sleep(milliseconds) {   const date = Date.now();   let currentDate = null;   do {     currentDate = Date.now();   } while (currentDate - date < milliseconds); }  console.log("Hello"); sleep(2000); console.log("World!");
setTimeout(function () {         // ...     }, 10000);  // or  .then(() => {   // ...   ({ timeout: 10000 });       });
function sleep(ms) {    return new Promise(resolve => setTimeout(resolve, ms)); }
timeout(ms) { //pass a time in milliseconds to this function     return new Promise(resolve => setTimeout(resolve, ms));   }
  
==============================
2743 at  Tue Oct 12 2021 13:30:47 GMT+0100 (GMT+01:00)
==============================
