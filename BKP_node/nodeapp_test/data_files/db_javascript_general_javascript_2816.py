==============================
 jquery calc height based on width  
==============================
$(function() {   var myDivWidth = $(".main-div").css("width") + "px";   // the variable will now have our div width   $(".main-div").css("height", myDivWidth)   // Another Way   $(".main-div").css({     "height": myDivWidth   }) })
  
==============================
2816 at  Tue Oct 12 2021 13:30:55 GMT+0100 (GMT+01:00)
==============================
