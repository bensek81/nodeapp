==============================
 document.ready()  
==============================
$( document ).ready(function() {     console.log( "ready!" ); }); 
$(function(){  	//jQuery code here  });
// A document ready block with JQery. $( document ).ready(function() {     // we ready for fire action with JQery. });   // A document ready block with javascript. document.addEventListener("DOMContentLoaded", function(event) {    // we ready for fire action with javascript. });
document.addEventListener("DOMContentLoaded", function(event) {     //we ready baby  });
$(document).ready(function(){   $("button").click(function(){     $("p").slideToggle();   }); });
<!doctype html> <html> <head> </head> <body> Your HTML here  <script> // self executing function here (function() {    // your page initialization code here    // the DOM will be available here  })(); </script> </body> </html> 
  
==============================
1033 at  Tue Oct 12 2021 13:27:49 GMT+0100 (GMT+01:00)
==============================
