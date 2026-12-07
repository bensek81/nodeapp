==============================
 how to change the background color in jquery  
==============================
$(document).ready(function() {   $("button").mouseover(function() {     var p = $("p#44.test").css("background-color", "yellow");     p.hide(1500).show(1500);     p.queue(function() {       p.css("background-color", "red");     });   }); }); 
$("#co").click(function(){    $(this).css({"backgroundColor" : "blue"}); });
  
==============================
1561 at  Tue Oct 12 2021 13:28:47 GMT+0100 (GMT+01:00)
==============================
