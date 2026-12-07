==============================
 delay in javascript  
==============================
var delayInMilliseconds = 1000; //1 second  setTimeout(function() {   //your code to be executed after 1 second }, delayInMilliseconds); 
//code before the pause setTimeout(function(){     //do what you need here }, 2000);
setTimeout(function() {  //your code here }, 1000);
console.log("Hello"); setTimeout(() => {  console.log("World!"); }, 2000); 
//single event i.e. alarm, time in milliseconds var timeout = setTimeout(function(){yourFunction()},10000); //repeated events, gap in milliseconds var interval = setInterval(function(){yourFunction()},1000);
setTimeout(function () {  //to do..  }, 1000); 
  
==============================
938 at  Tue Oct 12 2021 13:27:40 GMT+0100 (GMT+01:00)
==============================
