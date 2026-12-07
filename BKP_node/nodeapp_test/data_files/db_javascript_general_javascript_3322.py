==============================
 js redirect to another page  
==============================
// similar behavior as an HTTP redirect window.location.replace("http://stackoverflow.com");  // similar behavior as clicking on a link window.location.href = "http://stackoverflow.com";
<script>   window.location.href = "http://mywebsite.com/home.html"; </script>
window.location.href = "http://mywebsite.com/home.html";
window.location.replace('http://mywebsite.com/home.html');
<p onclick="myFunction()"></p> <script> function myFunction() { 	  window.location.href = "https://whereyouwouldliketogo.com" } </script>
// similar as an HTTP redirect, page will be not in browser history window.location.replace("/replaced.html");  // similar as clicking on a link, page will be on history :-) window.location.href = "/replaced.html"; 
  
==============================
3322 at  Tue Oct 12 2021 13:31:45 GMT+0100 (GMT+01:00)
==============================
