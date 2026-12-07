==============================
 html bind js file  
==============================
<script type="text/javascript" src="path-to-javascript-file.js"></script>
var jsFile = document.createElement("script"); jsFile.src = "homePage.js";  // it can be path also  "{themes('/scripts/homePage.js')}" document.body.appendChild(jsFile);  //append it as src to body
  
==============================
1884 at  Tue Oct 12 2021 13:29:19 GMT+0100 (GMT+01:00)
==============================
