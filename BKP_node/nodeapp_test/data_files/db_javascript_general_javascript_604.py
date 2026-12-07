==============================
 cancel settimeout  
==============================
var myVar;  function myFunction() {   myVar = setTimeout(function(){ alert("Hello"); }, 3000); }  function myStopFunction() {   clearTimeout(myVar); }
var timer1 = setTimeout(function() { removeStatusIndicator(); }, statusTimeout);  clearTimeout(timer1)
// wait 1000ms and then run func() let myTimeout = setTimeout(func, 1000); // cancel the timeout clearTimeout(myTimeout);
  
==============================
604 at  Tue Oct 12 2021 13:27:04 GMT+0100 (GMT+01:00)
==============================
