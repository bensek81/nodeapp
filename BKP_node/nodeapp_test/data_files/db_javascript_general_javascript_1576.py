==============================
 how to check if jquery is loaded  
==============================
$(document).ready(function(){   if (jQuery) {       // jQuery is loaded       alert("Yeah!");   } else {     // jQuery is not loaded     alert("Doesn't Work");   } });
/* Answer to: "test if jquery works" */  window.onload = function() {     if (window.jQuery) {           // jQuery is loaded           console.log("jQuery has loaded!");     } else {         // jQuery is not loaded         console.log("jQuery has not loaded!");     } }
window.onload = function() {     if (window.jQuery) {           // jQuery is loaded           alert("Yeah!");     } else {         // jQuery is not loaded         alert("Doesn't Work");     } }
  
==============================
1576 at  Tue Oct 12 2021 13:28:48 GMT+0100 (GMT+01:00)
==============================
