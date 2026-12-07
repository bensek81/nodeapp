272

Mon Oct 04 2021 19:24:27 GMT+0100 (GMT+01:00)

  code-examples  javascript  change background colour jquery  ?

$(document).ready(function() {
    $("button").mouseover(function() {
        var p = $("p#44.test").css("background-color", "yellow");
        p.hide(1500).show(1500);
        p.queue(function() {
            p.css("background-color", "red");
        });
    });
});

