==============================
 jquery click function  
==============================
$( "#target" ).click(function() {   alert( "Handler for .click() called." ); });
$('#selector').on('click',function(){     //Your code here });                  
$( "#other" ).click(function() {   $( "#target" ).click(); }); 
//1st way $(".searchCategory").click(function () {   //your code here });  //2nd way $(".searchCategory").on( "click",getCategory);	// getCategory is a function but don't need the pharenthesis //if you write getCategory() instead of getCategory when getCategory is a function with no pharamenters it might not work
$( "#target" ).click(function() {   alert( "Handler for .click() called." ); }); 
//Click for event to trigger  $( "#target" ).click(function() {   alert( "Handler for .click() called." ); });
  
==============================
2854 at  Tue Oct 12 2021 13:30:58 GMT+0100 (GMT+01:00)
==============================
