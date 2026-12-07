==============================
 js wait  
==============================
//code before the pause setTimeout(function(){     //do what you need here }, 2000); 
  setTimeout(function(){      console.log("Ready") }, 1000);
function sleep(milliseconds) {   const date = Date.now();   let currentDate = null;   do {     currentDate = Date.now();   } while (currentDate - date < milliseconds); }  console.log("Hello"); sleep(2000); console.log("World!");
//code before the pause setTimeout(function(){     //do what you need here }, 2000);
function sleep(milliseconds) {   const start = Date.now();   while (Date.now() - start < milliseconds); }  console.log("Hello"); sleep(2000); console.log("World!"); 
setTimeout(function () {         // ...     }, 10000);  // or  .then(() => {   // ...   ({ timeout: 10000 });       });
  
==============================
3406 at  Tue Oct 12 2021 13:31:53 GMT+0100 (GMT+01:00)
==============================
