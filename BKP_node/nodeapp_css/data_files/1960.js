1960

Mon Oct 04 2021 19:28:13 GMT+0100 (GMT+01:00)

  code-examples  javascript  spreadjs autofit column with minimum  ?

var _oldFn = GC.Spread.Sheets.CellTypes.Base.prototype.getAutoFitWidth;
GC.Spread.Sheets.CellTypes.Base.prototype.getAutoFitWidth = function() {
    let minWidth = 100;
    let width = _oldFn.apply(this, arguments);
    return Math.max(minWidth, width);
};

