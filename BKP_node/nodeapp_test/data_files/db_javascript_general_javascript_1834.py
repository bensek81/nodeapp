==============================
 how to set height dynamically in jquery  
==============================
// Calculate height according to the div width $(function() {   var myDivWidth = $(".main-div").css("width") + "px";   // the variable will now have our div width   $(".main-div").css("height", myDivWidth)   // Another Way   $(".main-div").css({     "height": myDivWidth   }) })
$('elem').height(); 
$(document).ready(function() {     var divHeight = $('.col-1').height();      $('.col-2').css('min-height', divHeight+'px'); });   
  
==============================
1834 at  Tue Oct 12 2021 13:29:13 GMT+0100 (GMT+01:00)
==============================
