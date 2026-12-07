==============================
 kendo angular grid date format  
==============================
<kendo-grid-column field="dateField" width="220" title="Open Date">     <ng-template kendoGridCellTemplate let-dataItem>         {{dataItem.dateField | date: 'MM/dd/yyyy'}}     </ng-template> </kendo-grid-column>
  
==============================
3437 at  Tue Oct 12 2021 13:31:57 GMT+0100 (GMT+01:00)
==============================
