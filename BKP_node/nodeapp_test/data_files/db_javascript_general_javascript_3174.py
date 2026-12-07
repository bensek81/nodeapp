==============================
 js do every x seconds  
==============================
const interval = setInterval(function() {    // method to be executed;  }, 5000);  clearInterval(interval); // thanks @Luca D'Amico 
window.setInterval(function() {   // do stuff }, 1000); // 1000 milliseconds (1 second)
// your function function myTimer() {     console.log(' each 1 second...'); }  var myVar = setInterval(myTimer, 1000); //setting the loop with time interval  clearInterval(myVar); //call this line to stop the loop 
  
==============================
3174 at  Tue Oct 12 2021 13:31:30 GMT+0100 (GMT+01:00)
==============================
