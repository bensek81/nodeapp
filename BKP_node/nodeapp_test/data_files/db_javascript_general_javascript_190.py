==============================
 Javascript stop setInterval  
==============================
var myInterval = setInterval(function(){console.log("mmk")}, 2000);    clearInterval(myInterval); //stop that interval
let myVar = setInterval(() => {console.log('bop'), 1000);  clearInterval(myVar);
clearInterval(interval)
let autoScroll = window.setInterval(() => {   if (window.scrollY >= document.getElementById('second-part').scrollHeight) {      clearInterval(autoScroll);   }    window.scrollBy(0, 10); }, 25);
 window.clearTimeout(yourTimer)
var refreshIntervalId = setInterval(fname, 10000); /* later */ clearInterval(refreshIntervalId); // See the docs for setInterval() and clearInterval()
  
==============================
190 at  Tue Oct 12 2021 13:26:19 GMT+0100 (GMT+01:00)
==============================
