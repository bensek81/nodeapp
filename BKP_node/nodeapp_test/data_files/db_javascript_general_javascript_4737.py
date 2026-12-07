==============================
 window.onload execute after load page  
==============================
/* javascript function is executed after 5 seconds page was loaded */ window.onload = function() {    setTimeout(loadAfterTime, 5000) };    function loadAfterTime(){    document.getElementById("menu").style.display="block"; }
//put your JS code in document.onload = function { 	// the code here will run when all the HTML is loaded (but the css and the images may miss) }  // or in window.onload = function {   // the code here will run when the whole page is loaded (including css and images) }
<body onload="script();"> <!-- will call the function script when the body is load -->
  
==============================
4737 at  Tue Oct 12 2021 13:34:12 GMT+0100 (GMT+01:00)
==============================
