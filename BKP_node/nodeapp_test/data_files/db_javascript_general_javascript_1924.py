==============================
 immediately invoked function expression  
==============================
(function () {     statements })();
(function() {   /* */ })() 
result = (function(a, b){     return a - b; })(100, 42);  console.log(result); // 58
(() => {   /* */ })() 
(function () {     var aName = "Barry"; })(); // Variable aName is not accessible from the outside scope aName // throws "Uncaught ReferenceError: aName is not defined" 
  
==============================
1924 at  Tue Oct 12 2021 13:29:23 GMT+0100 (GMT+01:00)
==============================
