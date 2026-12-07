==============================
 html tag run only after whole page is loaded  
==============================
//two ways of executing JS code after page is loaded, use "DOMContentLoaded" when able    document.addEventListener("DOMContentLoaded", function(){      //dom is fully loaded, but maybe waiting on images & css files  });    window.addEventListener("load", function(){      //everything is fully loaded, don't use me if you can use DOMContentLoaded  });
//put your JS code in document.onload = function { 	// the code here will run when all the HTML is loaded (but the css and the images may miss) }  // or in window.onload = function {   // the code here will run when the whole page is loaded (including css and images) }
<body onload="script();"> <!-- will call the function script when the body is load -->
  
==============================
1897 at  Tue Oct 12 2021 13:29:20 GMT+0100 (GMT+01:00)
==============================
