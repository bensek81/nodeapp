==============================
 stop settimeout  
==============================
var myVar;  function myFunction() {   myVar = setTimeout(function(){ alert("Hello"); }, 3000); }  function myStopFunction() {   clearTimeout(myVar); }
var timer1 = setTimeout(function() { removeStatusIndicator(); }, statusTimeout);  clearTimeout(timer1)
  
==============================
4470 at  Tue Oct 12 2021 13:33:43 GMT+0100 (GMT+01:00)
==============================
