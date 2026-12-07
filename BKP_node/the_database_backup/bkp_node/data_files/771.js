771

Mon Oct 04 2021 19:25:25 GMT+0100 (GMT+01:00)

  code-examples  javascript  how to give a label padding through jquery  ?

$(document).ready(function() {
    var paddingTop = 10;
    $(".box h3").not(":first").each(function() {
        $(this).css("paddingTop", paddingTop + "px");
        paddingTop += 10;
    });
});
$(document).ready(function() {
    $(".box h3").not(":first").css("paddingTop", "10px");
});

