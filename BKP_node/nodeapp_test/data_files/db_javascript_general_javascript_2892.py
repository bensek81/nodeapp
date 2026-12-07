==============================
 jquery each  
==============================
var arr = ['one','two','three','four','five']; $.each(arr, function(index, value){ 	console.log('The value at arr[' + index + '] is: ' + value); });
$( "li" ).each(function( index ) {   console.log( index + ": " + $( this ).text() ); });
$( "li" ).each(function( index ) {   console.log( index + ": " + $( this ).text() ); }); 
//Array $.each( arr, function( index, value ){     sum += value; });  //Object $.each( obj, function( key, value ) {     sum += value; });
$('.testimonial').each(function(){     //if statement here      // use $(this) to reference the current div in the loop     //you can try something like...     if(condition){     }  });
 $(querySelector).each(( index, value ) => {     // do stuff }); 
  
==============================
2892 at  Tue Oct 12 2021 13:31:02 GMT+0100 (GMT+01:00)
==============================
