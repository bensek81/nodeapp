==============================
 how to delay iterations in javascript  
==============================
var i = 1;                  //  set your counter to 1  function myLoop() {         //  create a loop function   setTimeout(function() {   //  call a 3s setTimeout when the loop is called     console.log('hello');   //  your code here     i++;                    //  increment the counter     if (i < 10) {           //  if the counter < 10, call the loop function       myLoop();             //  ..  again which will trigger another      }                       //  ..  setTimeout()   }, 3000) }  myLoop();                   //  start the loop
  
==============================
1616 at  Tue Oct 12 2021 13:28:52 GMT+0100 (GMT+01:00)
==============================
