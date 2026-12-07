==============================
 how to use jquery in chrome dev tools  
==============================
var jq = document.createElement('script'); jq.src = "https://cdnjs.cloudflare.com/ajax/libs/jquery/3.3.1/jquery.min.js"; document.getElementsByTagName('head')[0].appendChild(jq); // ... give time for script to load, then type (or see below for non wait option) jQuery.noConflict();
  
==============================
1869 at  Tue Oct 12 2021 13:29:17 GMT+0100 (GMT+01:00)
==============================
