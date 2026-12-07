==============================
 check if jquery is loaded  
==============================
$(document).ready(function(){   if (jQuery) {       // jQuery is loaded       alert("Yeah!");   } else {     // jQuery is not loaded     alert("Doesn't Work");   } });
if (typeof jQuery == "undefined") {   alert("JQuery is not installed"); } else {   alert("JQuery is installed correctly!"); }
/* Answer to: "test if jquery works" */  window.onload = function() {     if (window.jQuery) {           // jQuery is loaded           console.log("jQuery has loaded!");     } else {         // jQuery is not loaded         console.log("jQuery has not loaded!");     } }
window.onload = function() {     if (window.jQuery) {           // jQuery is loaded           alert("Yeah!");     } else {         // jQuery is not loaded         alert("Doesn't Work");     } }
jQuery offers several ways to attach a function that will run when the DOM is ready. All of the following syntaxes are equivalent:  $( handler ) $( document ).ready( handler ) $( "document" ).ready( handler ) $( "img" ).ready( handler ) $().ready( handler )
window.onload = function() {     if (window.jQuery) {           // jQuery is loaded           alert("Yeah!");     } else {         // jQuery is not loaded         alert("Doesn't Work");     } } 
  
==============================
690 at  Tue Oct 12 2021 13:27:13 GMT+0100 (GMT+01:00)
==============================
