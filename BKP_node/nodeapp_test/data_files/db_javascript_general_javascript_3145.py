==============================
 js cleartimeout  
==============================
var myVar;  function myFunction() {   myVar = setTimeout(function(){ alert("Hello"); }, 3000); }  function myStopFunction() {   clearTimeout(myVar); }
var timer; function endAndStartTimer() {   window.clearTimeout(timer);   var millisecBeforeRedirect = 10000;    timer = window.setTimeout(function() {     alert('Hello!');   }, millisecBeforeRedirect);  }
The clearTimeout() method of the WindowOrWorkerGlobalScope mixin cancels a timeout previously established by calling setTimeout().
  
==============================
3145 at  Tue Oct 12 2021 13:31:28 GMT+0100 (GMT+01:00)
==============================
