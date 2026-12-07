==============================
 jquery prevent form submit  
==============================
    //option A     $("form").submit(function(e){         e.preventDefault();     });
<html>     <head>         <script type="text/javascript" src="http://ajax.googleapis.com/ajax/libs/jquery/1.7.1/jquery.min.js"></script>         <script type='text/javascript'>          $(document).ready(function() {             //option A             $("form").submit(function(e){                 alert('submit intercepted');                 e.preventDefault(e);             });         });         </script>     </head>      <body>         <form action="page_url" method="GET">           Search <input type='text' name='q' />           <input type='submit'/>         </form>     </body> </html>
  
==============================
2994 at  Tue Oct 12 2021 13:31:12 GMT+0100 (GMT+01:00)
==============================
