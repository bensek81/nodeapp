==============================
 redirect javascript  
==============================
// similar behavior as an HTTP redirect window.location.replace("http://stackoverflow.com");  // similar behavior as clicking on a link window.location.href = "http://stackoverflow.com";
<script>   window.location.href = "http://mywebsite.com/home.html"; </script>
window.location.href = "http://mywebsite.com/home.html";
// removes the link from the history,  // e.g. if you would click the arrow back in any browser // user wouldn't return to that site window.location.replace("http://stackoverflow.com");  // similar behavior as clicking on a link // user will return to that site if pressing arrow back window.location.href = "http://stackoverflow.com"; 
window.location.replace('http://mywebsite.com/home.html');
<p onclick="myFunction()"></p> <script> function myFunction() { 	  window.location.href = "https://whereyouwouldliketogo.com" } </script>
__code-examples__javascript__redirect_javascript__?
// similar behavior as an HTTP redirect window.location.replace("http://stackoverflow.com");  // similar behavior as clicking on a link window.location.href = "http://stackoverflow.com";
<script>   window.location.href = "http://mywebsite.com/home.html"; </script>
window.location.href = "http://mywebsite.com/home.html";
// removes the link from the history,  // e.g. if you would click the arrow back in any browser // user wouldn't return to that site window.location.replace("http://stackoverflow.com");  // similar behavior as clicking on a link // user will return to that site if pressing arrow back window.location.href = "http://stackoverflow.com"; 
window.location.replace('http://mywebsite.com/home.html');
<p onclick="myFunction()"></p> <script> function myFunction() { 	  window.location.href = "https://whereyouwouldliketogo.com" } </script>
  
==============================
4127 at  Tue Oct 12 2021 13:33:09 GMT+0100 (GMT+01:00)
==============================
