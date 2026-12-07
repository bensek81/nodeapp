==============================
 javascript redirect example  
==============================
// similar behavior as an HTTP redirect window.location.replace("http://stackoverflow.com");  // similar behavior as clicking on a link window.location.href = "http://stackoverflow.com";
window.location.href = "http://mywebsite.com/home.html";
window.location.replace('http://mywebsite.com/home.html');
<html>   <head>     <script type="text/javascript">       function RedirectionJavascript(){         document.location.href="http://manouvellepage.com";       }    </script>   </head>   <body onLoad="setTimeout('RedirectionJavascript()', 2000)">      <div>Dans 2 secondes vous allez &ecirc;tre redirig&eacute; vers http://manouvellepage.com</div>   </body> </html>
  
==============================
2525 at  Tue Oct 12 2021 13:30:25 GMT+0100 (GMT+01:00)
==============================
