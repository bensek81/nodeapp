==============================
 jquery doc ready  
==============================
// jQuery document ready $(document).ready(function() {      });
document.addEventListener("DOMContentLoaded", function(event) {     //we ready baby  });
// A jQuery( document ).ready() block. jQuery( document ).ready(function() {     console.log( "ready!" ); });
// A $( document ).ready() block. $( document ).ready(function() {     console.log( "ready!" ); }); 
The .ready() method is typically used with an anonymous function: $( document ).ready(function() {   // Handler for .ready() called. });  Which is equivalent to the recommended way of calling: $(function() {   // Handler for .ready() called. });
$(document).ready(() => { 	console.log('ready'); });
  
==============================
2888 at  Tue Oct 12 2021 13:31:02 GMT+0100 (GMT+01:00)
==============================
