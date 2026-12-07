848

Mon Oct 04 2021 19:25:33 GMT+0100 (GMT+01:00)

  code-examples  javascript  html form not submit on enter  ?

$(document).ready(function() {
    $(window).keydown(function(event) {
        if (event.keyCode == 13) {
            event.preventDefault();
            return false;
        }
    });
});

