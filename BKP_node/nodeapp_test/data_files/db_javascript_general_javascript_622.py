==============================
 change background colour jquery  
==============================
$(document).ready(function() {   $("button").mouseover(function() {     var p = $("p#44.test").css("background-color", "yellow");     p.hide(1500).show(1500);     p.queue(function() {       p.css("background-color", "red");     });   }); }); 
  
==============================
622 at  Tue Oct 12 2021 13:27:06 GMT+0100 (GMT+01:00)
==============================
