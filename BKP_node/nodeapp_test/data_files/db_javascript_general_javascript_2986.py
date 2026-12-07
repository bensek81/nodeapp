==============================
 jquery onclick function  
==============================
$( "#target" ).click(function() {   alert( "Handler for .click() called." ); });
$('#selector').on('click',function(){     //Your code here });                  
 $('h1').click(function () {         $(this).css('color', 'blue')     });
$( "#other" ).click(function() {   $( "#target" ).click(); }); 
//1st way $(".searchCategory").click(function () {   //your code here });  //2nd way $(".searchCategory").on( "click",getCategory);	// getCategory is a function but don't need the pharenthesis //if you write getCategory() instead of getCategory when getCategory is a function with no pharamenters it might not work
$( "#dataTable tbody tr" ).on( "click", function() {   console.log( $( this ).text() ); }); 
  
==============================
2986 at  Tue Oct 12 2021 13:31:11 GMT+0100 (GMT+01:00)
==============================
