620

Mon Oct 04 2021 19:25:07 GMT+0100 (GMT+01:00)

  code-examples  javascript  get last day of month typescript  ?

var date = new Date();
var firstDay = new Date(date.getFullYear(), date.getMonth(), 1);
var lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0);
var today = new Date();
var lastDayOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);

