==============================
 jquery document load  
==============================
// jQuery document ready $(document).ready(function() {      });
$(document).ready(function () {   // Function code here. });
$(document).ready(function() {   // code here });
$(function(){   // equal to $( document ).ready(function() { });   
jQuery offers several ways to attach a function that will run when the DOM is ready. All of the following syntaxes are equivalent:  $( handler ) $( document ).ready( handler ) $( "document" ).ready( handler ) $( "img" ).ready( handler ) $().ready( handler )
$( window ).load(function() {   // Run code }); 
  
==============================
2889 at  Tue Oct 12 2021 13:31:02 GMT+0100 (GMT+01:00)
==============================
