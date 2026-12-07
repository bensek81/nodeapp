==============================
 hover event javascript  
==============================
let test = document.getElementById("test");  test.addEventListener("mouseover", function( event ) {   alert("mouse over test!")   , false);
element.addEventListener('mouseover',someFunction);
element.onmouseover = function() {   //Hovering }
<img onmouseover="enlargeImage(this)" border="0" src="smiley.gif" alt="Smiley" width="32" height="32">  <script> function enlargeImage(x) {   x.style.height = "64px";   x.style.width = "64px"; } </script>
onmouseover event 
  
==============================
1511 at  Tue Oct 12 2021 13:28:41 GMT+0100 (GMT+01:00)
==============================
