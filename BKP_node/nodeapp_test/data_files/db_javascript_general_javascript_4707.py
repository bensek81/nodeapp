==============================
 wait for time javascript  
==============================
//code before the pause setTimeout(function(){     //do what you need here }, 2000);
function sleep(milliseconds) {   const start = Date.now();   while (Date.now() - start < milliseconds); }  console.log("Hello"); sleep(2000); console.log("World!"); 
setTimeout(function () {         // ...     }, 10000);  // or  .then(() => {   // ...   ({ timeout: 10000 });       });
  
==============================
4707 at  Tue Oct 12 2021 13:34:09 GMT+0100 (GMT+01:00)
==============================
