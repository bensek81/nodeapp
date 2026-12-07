1332

Mon Oct 04 2021 19:26:49 GMT+0100 (GMT+01:00)

  code-examples  javascript  jquery toggle checkbox  ?

checkBoxes.attr("checked", !checkBoxes.attr("checked"));
$("#chkAll").on("click", function() {
    $("input[name=checkBoxName]").prop("checked", $(this).prop("checked"));
});
$(document).ready(function() {
    $("#select-all-teammembers").click(function() {
        var checkBoxes = $("input[name=recipients\[\]]");
        checkBoxes.prop("checked", !checkBoxes.prop("checked"));
    });
});

