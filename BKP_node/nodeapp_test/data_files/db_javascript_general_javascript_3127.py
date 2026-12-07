==============================
 js capture all errors  
==============================
<html>    <head>       <script>          <!--             window.onerror = function (msg, url, line) {                alert("Message : " + msg );                alert("url : " + url );                alert("Line number : " + line );             }          //-->       </script>    </head>    <body>       <p>Click the following to see the result:</p>        <form>          <input type = "button" value = "Click Me" onclick = "myFunc();" />       </form>    </body> </html>
  
==============================
3127 at  Tue Oct 12 2021 13:31:26 GMT+0100 (GMT+01:00)
==============================
