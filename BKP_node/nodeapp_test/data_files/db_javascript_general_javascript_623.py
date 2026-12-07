==============================
 change background image with jquery  
==============================
jQuery(document).ready(function($) {     $('.bg-image').css("background-image", "url('myurl.jpg')"); });
$(document).ready(function() {   $("button").mouseover(function() {     var p = $("p#44.test").css("background-color", "yellow");     p.hide(1500).show(1500);     p.queue(function() {       p.css("background-color", "red");     });   }); }); 
var imageUrl = "images/sky.jpg"; $(".div_with_class").css("background-image", "url(" + imageUrl + ")");
$('myObject').css('background-image', 'url(' + imageUrl + ')'); 
  
==============================
623 at  Tue Oct 12 2021 13:27:06 GMT+0100 (GMT+01:00)
==============================
