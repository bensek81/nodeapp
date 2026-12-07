==============================
 document ready without jquery  
==============================
// jQuery document ready $(document).ready(function() {      });
document.addEventListener("DOMContentLoaded", function(event) {    //do work });
$(function(){  	//jQuery code here  });
document.addEventListener("DOMContentLoaded", function(event) {     //we ready baby  });
The .ready() method is typically used with an anonymous function: $( document ).ready(function() {   // Handler for .ready() called. });  Which is equivalent to the recommended way of calling: $(function() {   // Handler for .ready() called. });
document.addEventListener("DOMContentLoaded", function(event) {    //do work }); 
  
==============================
1048 at  Tue Oct 12 2021 13:27:50 GMT+0100 (GMT+01:00)
==============================
