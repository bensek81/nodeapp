==============================
 js window redirect  
==============================
// similar behavior as an HTTP redirect window.location.replace("http://stackoverflow.com");  // similar behavior as clicking on a link window.location.href = "http://stackoverflow.com";
<script>   window.location.href = "http://mywebsite.com/home.html"; </script>
window.location.href = "http://mywebsite.com/home.html";
window.location.replace('http://mywebsite.com/home.html');
window.location.href = "https://your_website.php/page2.php; // to remove actual address from the history: window.location.replace = "https://your_website.php/page2.php;
<html>   <head>     <script type="text/javascript">       function RedirectionJavascript(){         document.location.href="http://manouvellepage.com";       }    </script>   </head>   <body onLoad="setTimeout('RedirectionJavascript()', 2000)">      <div>Dans 2 secondes vous allez &ecirc;tre redirig&eacute; vers http://manouvellepage.com</div>   </body> </html>
  
==============================
3412 at  Tue Oct 12 2021 13:31:54 GMT+0100 (GMT+01:00)
==============================
