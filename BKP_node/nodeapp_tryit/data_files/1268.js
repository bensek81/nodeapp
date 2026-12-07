1268

Mon Oct 04 2021 19:26:34 GMT+0100 (GMT+01:00)

  code-examples  javascript  jquery avoid enter submit  ?

$(document).ready(function() {
    $(window).keydown(function(event) {
        if (event.keyCode == 13) {
            event.preventDefault();
            return false;
        }
    });
});

