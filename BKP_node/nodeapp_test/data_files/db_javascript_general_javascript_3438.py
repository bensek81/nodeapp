==============================
 kendo grid get all selected items  
==============================
var grid = $("#grid").data("kendoGrid"); var selected = []; grid.select().each(function(){     selected.push(grid.dataItem(this)); });
  
==============================
3438 at  Tue Oct 12 2021 13:31:57 GMT+0100 (GMT+01:00)
==============================
