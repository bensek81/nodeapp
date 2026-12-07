==============================
 jquery loop through array  
==============================
var arr = ['one','two','three','four','five']; $.each(arr, function(index, value){ 	console.log('The value at arr[' + index + '] is: ' + value); });
$( "li" ).each(function( index ) {   console.log( index + ": " + $( this ).text() ); }); 
//looping through list elements in jquery $('#myUlID li').each(function() {   console.log($(this)); })
//Array $.each( arr, function( index, value ){     sum += value; });  //Object $.each( obj, function( key, value ) {     sum += value; });
$( "li" ).each( function( index, element ){     console.log( $( this ).text() ); });   // Logs the following: // Link 1 // Link 2 // Link 3 
// Generic Jquery Loop var i; for (i = 0; i < substr.length; ++i) {     // do something with `substr[i]` }
  
==============================
2964 at  Tue Oct 12 2021 13:31:09 GMT+0100 (GMT+01:00)
==============================
