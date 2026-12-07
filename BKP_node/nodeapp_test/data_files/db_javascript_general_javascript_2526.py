==============================
 javascript redirect function  
==============================
// similar behavior as an HTTP redirect window.location.replace("http://stackoverflow.com");  // similar behavior as clicking on a link window.location.href = "http://stackoverflow.com";
window.location.href = "http://mywebsite.com/home.html";
<p onclick="myFunction()"></p> <script> function myFunction() { 	  window.location.href = "https://whereyouwouldliketogo.com" } </script>
<html>   <head>     <script type="text/javascript">       function RedirectionJavascript(){         document.location.href="http://manouvellepage.com";       }    </script>   </head>   <body onLoad="setTimeout('RedirectionJavascript()', 2000)">      <div>Dans 2 secondes vous allez &ecirc;tre redirig&eacute; vers http://manouvellepage.com</div>   </body> </html>
  
==============================
2526 at  Tue Oct 12 2021 13:30:25 GMT+0100 (GMT+01:00)
==============================
