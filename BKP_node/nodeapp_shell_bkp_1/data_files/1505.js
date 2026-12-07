1505

Mon Oct 04 2021 19:27:12 GMT+0100 (GMT+01:00)

  code-examples  javascript  kendo grid get all selected items  ?

var grid = $("#grid").data("kendoGrid");
var selected = [];
grid.select().each(function() {
    selected.push(grid.dataItem(this));
});

