==============================
 spreadjs autofit column with minimum  
==============================
var _oldFn = GC.Spread.Sheets.CellTypes.Base.prototype.getAutoFitWidth; GC.Spread.Sheets.CellTypes.Base.prototype.getAutoFitWidth = function() {   let minWidth = 100;   let width = _oldFn.apply(this, arguments);   return Math.max(minWidth, width); };
  
==============================
4458 at  Tue Oct 12 2021 13:33:42 GMT+0100 (GMT+01:00)
==============================
