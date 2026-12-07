1270

Mon Oct 04 2021 19:26:35 GMT+0100 (GMT+01:00)

  code-examples  javascript  jquery calc height based on width  ?

$(function() {
            var myDivWidth = $(".main-div").css("width") + "px"; // the variable will now have our div width   $(".main-div").css("height", myDivWidth)   // Another Way   $(".main-div").css({     "height": myDivWidth   }) })

