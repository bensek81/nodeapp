==============================
 document ready javascript  
==============================
// jQuery document ready $(document).ready(function() {      });
$( document ).ready(function() {     console.log( "ready!" ); }); 
document.addEventListener("DOMContentLoaded", function() {   // code });
//two ways of executing JS code after page is loaded, use "DOMContentLoaded" when able    document.addEventListener("DOMContentLoaded", function(){      //dom is fully loaded, but maybe waiting on images & css files  });    window.addEventListener("load", function(){      //everything is fully loaded, don't use me if you can use DOMContentLoaded  });
// A document ready block with JQery. $( document ).ready(function() {     // we ready for fire action with JQery. });   // A document ready block with javascript. document.addEventListener("DOMContentLoaded", function(event) {    // we ready for fire action with javascript. });
$(document).ready(function(){   $("button").click(function(){     $("p").slideToggle();   }); });
  
==============================
1044 at  Tue Oct 12 2021 13:27:50 GMT+0100 (GMT+01:00)
==============================
