==============================
 jquery click event  
==============================
$( "#target" ).click(function() {   alert( "Handler for .click() called." ); });
$('#selector').on('click',function(){     //Your code here });                  
$( "#other" ).click(function() {   $( "#target" ).click(); }); 
$( "#target" ).click(function() {   alert( "Handler for .click() called." ); }); 
//Click for event to trigger  $( "#target" ).click(function() {   alert( "Handler for .click() called." ); });
$(document).on("click","#test-element",function() {});
  
==============================
2853 at  Tue Oct 12 2021 13:30:58 GMT+0100 (GMT+01:00)
==============================
