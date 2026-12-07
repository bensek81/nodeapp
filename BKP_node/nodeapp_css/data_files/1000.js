1000

Mon Oct 04 2021 19:25:51 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript date first day of current month  ?

var date = new Date();
var firstDay = new Date(date.getFullYear(), date.getMonth(), 1);
var lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0);

