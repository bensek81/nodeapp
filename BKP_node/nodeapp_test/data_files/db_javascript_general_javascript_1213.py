==============================
 find sibling in jquery  
==============================
Use jQuery .siblings() to select the matching sibling.  $(this).siblings('.bidbutton');
$( "li.third-item" ).siblings().css( "background-color", "red" ); 
$(myContextNode).siblings("span.myClass") 
<!doctype html> <html lang="en"> <head>   <meta charset="utf-8">   <title>siblings demo</title>   <script src="https://code.jquery.com/jquery-3.4.1.js"></script> </head> <body>   <div><span>Hello</span></div> <p class="selected">Hello Again</p> <p>And Again</p>   <script> $( "p" ).siblings( ".selected" ).css( "background", "yellow" ); </script>   </body> </html> 
  
==============================
1213 at  Tue Oct 12 2021 13:28:11 GMT+0100 (GMT+01:00)
==============================
