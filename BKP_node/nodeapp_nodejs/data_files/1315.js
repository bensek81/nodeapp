1315

Mon Oct 04 2021 19:26:45 GMT+0100 (GMT+01:00)

  code-examples  javascript  jquery remove all tr from table  ?

$("#MyTable").on("click", "#DeleteButton", function() {
    $(this).closest("tr").remove();
});
$("#tableId > tbody").empty();

