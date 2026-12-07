==============================
 add id jquery  
==============================
$('element').attr('id', 'value');
var $newdiv1 = $( "<div id='object1'></div>" ),   newdiv2 = document.createElement( "div" ),   existingdiv1 = document.getElementById( "foo" );   $( "body" ).append( $newdiv1, [ newdiv2, existingdiv1 ] ); 
$( "li" ).add( "<p id='new'>new paragraph</p>" )   .css( "background-color", "red" ); 
$( "p" ).add( "div" ).addClass( "widget" ); var pdiv = $( "p" ).add( "div" ); 
<!doctype html> <html lang="en"> <head>   <meta charset="utf-8">   <title>add demo</title>   <script src="https://code.jquery.com/jquery-3.5.0.js"></script> </head> <body>   <p>Hello</p> <span>Hello Again</span>   <script> $( "p" ).add( "span" ).css( "background", "yellow" ); </script>   </body> </html> 
<!doctype html> <html lang="en"> <head>   <meta charset="utf-8">   <title>add demo</title>   <script src="https://code.jquery.com/jquery-3.5.0.js"></script> </head> <body>   <p>Hello</p>   <script> $( "p" ).clone().add( "<span>Again</span>" ).appendTo( document.body ); </script>   </body> </html> 
  
==============================
344 at  Tue Oct 12 2021 13:26:37 GMT+0100 (GMT+01:00)
==============================
