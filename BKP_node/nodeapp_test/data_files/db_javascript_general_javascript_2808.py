==============================
 jquery attribute selector  
==============================
Syntax $("[attribute|='value']")  <!DOCTYPE html> <html> <head> <script src="https://ajax.googleapis.com/ajax/libs/jquery/3.4.1/jquery.min.js"></script> <script> $(document).ready(function(){   $("p[title|='Tomorrow']").css("background-color", "yellow");});   </script> </head> <body>  <p title="Tomorrow">This is a paragraph.</p> <p title="tomorrow">This is a paragraph.</p> <p title="Tom">This is a paragraph.</p> <p title="See You Tomorrow">This is a paragraph.</p> <p title="Tomorrow-the day after today">This is a paragraph.</p>  <p>This selector selects all elements with a title attribute value equal to 'Tomorrow', or starting with 'Tomorrow' followed by a hyphen.</p>  </body> </html> 
$('td[name ="tcol1"]')   // matches exactly 'tcol1' $('td[name^="tcol"]' )   // matches those that begin with 'tcol' $('td[name$="tcol"]' )   // matches those that end with 'tcol' $('td[name*="tcol"]' )   // matches those that contain 'tcol'
$("ul[data-group='Companies'] li[data-company='Microsoft']") //Get all elements with data-company="Microsoft" below "Companies"  $("ul[data-group='Companies'] li:not([data-company='Microsoft'])") //get all elements with data-company!="Microsoft" below "Companies" 
  
==============================
2808 at  Tue Oct 12 2021 13:30:53 GMT+0100 (GMT+01:00)
==============================
