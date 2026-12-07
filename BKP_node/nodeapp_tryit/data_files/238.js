238

Mon Oct 04 2021 19:24:23 GMT+0100 (GMT+01:00)

  code-examples  javascript  bootstrap alert auto close  ?

$("#success-alert").fadeTo(2000, 500).slideUp(500, function() {
    $("#success-alert").slideUp(500);
});
$(document).ready(function() {
    $("#success-alert").hide();
    $("#myWish").click(function showAlert() {
        $("#success-alert").fadeTo(2000, 500).slideUp(500, function() {
            $("#success-alert").slideUp(500);
        });
    });
});

