1307

Mon Oct 04 2021 19:26:43 GMT+0100 (GMT+01:00)

  code-examples  javascript  jquery on click add class  ?

$(document).ready(function() {
    $("button").click(function() {
        $(".p").addClass("intro");
    });
});
var someElement = document.getElementById("myElement");
someElement.className += " newclass"; //add "newclass" to element (space in front is important)

