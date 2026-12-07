==============================
 jquery get 2 hours frmo now  
==============================
<html>    <head>       <title>JavaScript setHours Method</title>    </head>    <body>       <script>          var dt = new Date();          dt.setHours( dt.getHours() + 2 );          document.write( dt );       </script>    </body> </html>
Date.prototype.addHours = function(h) {   this.setTime(this.getTime() + (h*60*60*1000));   return this; }
  
==============================
2904 at  Tue Oct 12 2021 13:31:03 GMT+0100 (GMT+01:00)
==============================
