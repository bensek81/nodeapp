1676

Mon Oct 04 2021 19:27:35 GMT+0100 (GMT+01:00)

  code-examples  javascript  on click fade out jquery  ?

$(document).ready(function() {
    $("button").click(function() {
        $("p").fadeOut(2500);
    });
});
$(document).ready(function() {
    $("button").click(function() {
        $("p").fadeOut();
    });
});

