1873

Mon Oct 04 2021 19:28:03 GMT+0100 (GMT+01:00)

  code-examples  javascript  remove tr in table jquery  ?

$("#MyTable").on("click", "#DeleteButton", function() {
    $(this).closest("tr").remove();
});

