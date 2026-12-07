1040

Mon Oct 04 2021 19:25:59 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript get current month start and end date  ?

var date = new Date();
var firstDay = new Date(date.getFullYear(), date.getMonth(), 1);
var lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0);

