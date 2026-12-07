==============================
 dom ready js  
==============================
$( document ).ready(function() {     console.log( "ready!" ); }); 
document.addEventListener("DOMContentLoaded", function() {   // code });
// A $( document ).ready() block. $( document ).ready(function() {     console.log( "ready!" ); }); 
$(document).ready(function(){   $("button").click(function(){     $("p").slideToggle();   }); });
window.onload = function() {  };
// without jQuery (doesn't work in older IEs) document.addEventListener('DOMContentLoaded', function(){      // your code goes here }, false); 
__code-examples__javascript__dom_ready_js__?
$( document ).ready(function() {     console.log( "ready!" ); }); 
document.addEventListener("DOMContentLoaded", function() {   // code });
// A $( document ).ready() block. $( document ).ready(function() {     console.log( "ready!" ); }); 
$(document).ready(function(){   $("button").click(function(){     $("p").slideToggle();   }); });
window.onload = function() {  };
// without jQuery (doesn't work in older IEs) document.addEventListener('DOMContentLoaded', function(){      // your code goes here }, false); 
  
==============================
1055 at  Tue Oct 12 2021 13:27:51 GMT+0100 (GMT+01:00)
==============================
