1279

Mon Oct 04 2021 19:26:37 GMT+0100 (GMT+01:00)

  code-examples  javascript  jquery click on parent but not child  ?

$(document).ready(function() {
    $(".header").click(function() {
        $(this).children(".children").toggle();
    });
    $(".header a").click(function(e) {
        e.stopPropagation();
    });
});

