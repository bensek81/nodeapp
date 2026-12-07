==============================
 for each loop class jquery  
==============================
$('.testimonial').each(function(i, obj) {     //test }); 
$( "li" ).each(function( index ) {   console.log( index + ": " + $( this ).text() ); }); 
var slides = document.getElementsByClassName("slide"); for (var i = 0; i < slides.length; i++) {    Distribute(slides.item(i)); }
$('.testimonial').each(function(){     //if statement here      // use $(this) to reference the current div in the loop     //you can try something like...     if(condition){     }  });
  
==============================
1248 at  Tue Oct 12 2021 13:28:14 GMT+0100 (GMT+01:00)
==============================
