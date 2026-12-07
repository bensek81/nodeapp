==============================
 js redirect  
==============================
// similar behavior as an HTTP redirect window.location.replace("http://stackoverflow.com");  // similar behavior as clicking on a link window.location.href = "http://stackoverflow.com";
<script>   window.location.href = "http://mywebsite.com/home.html"; </script>
<button onclick="location.href='www.yoursite.com'">Click Me</button>
window.location.href = "http://mywebsite.com/home.html";
// similar as an HTTP redirect, page will be not in browser history window.location.replace("/replaced.html");  // similar as clicking on a link, page will be on history :-) window.location.href = "/replaced.html"; 
window.location.href = "https://your_website.php/page2.php; // to remove actual address from the history: window.location.replace = "https://your_website.php/page2.php;
  
==============================
3319 at  Tue Oct 12 2021 13:31:45 GMT+0100 (GMT+01:00)
==============================
