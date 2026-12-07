==============================
 window onload javascript  
==============================
//two ways of executing JS code after page is loaded, use "DOMContentLoaded" when able    document.addEventListener("DOMContentLoaded", function(){      //dom is fully loaded, but maybe waiting on images & css files  });    window.addEventListener("load", function(){      //everything is fully loaded, don't use me if you can use DOMContentLoaded  });
window.onload = function() {   // Some code }; 
//Use window.onload to to execute JavaScript only after the HTML has loaded //Syntax:  window.onload = function() {   //JavaScript goes here }
window.onload = function() {   // Code here }
//use window.onload=()=>{};
<body onload="myFunction()">
  
==============================
4742 at  Tue Oct 12 2021 13:34:13 GMT+0100 (GMT+01:00)
==============================
