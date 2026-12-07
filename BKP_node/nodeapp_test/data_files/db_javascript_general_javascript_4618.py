==============================
 url in js  
==============================
var currentUrl = window.location.href;
window.location.protocol = &ldquo;http:&rdquo; window.location.host = &ldquo;css-tricks.com&rdquo; window.location.pathname = &ldquo;/example/index.html&rdquo; window.location.search = &ldquo;?s=flexbox&rdquo;const postID = (new URLSearchParams(window.location.search)).get('post'); 
window.location.hostname
<!DOCTYPE html> <html> <body>  <h2>JavaScript</h2>  <h3>The window.location object</h3>  <p id="demo"></p>  <script> document.getElementById("demo").innerHTML =  "The full URL of this page is:<br>" + window.location.href; </script>  </body> </html> 
  
==============================
4618 at  Tue Oct 12 2021 13:33:59 GMT+0100 (GMT+01:00)
==============================
