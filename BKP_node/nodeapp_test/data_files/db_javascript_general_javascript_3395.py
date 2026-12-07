==============================
 js timer wait before functoin  
==============================
//code before the pause setTimeout(function(){     //do what you need here }, 2000);
 wait(ms) {         return new Promise(resolve => setTimeout(resolve, ms));  }
setTimeout(() => {  console.log("World!"); }, 2000);
  
==============================
3395 at  Tue Oct 12 2021 13:31:52 GMT+0100 (GMT+01:00)
==============================
