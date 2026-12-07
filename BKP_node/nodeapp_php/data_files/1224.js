1224

Mon Oct 04 2021 19:26:27 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript today minus 1 day  ?

var d = new Date();
d.setDate(d.getDate() - 1);
var myCurrentDate = new Date();
var myPastDate = new Date(myCurrentDate);
myPastDate.setDate(myPastDate.getDate() - 8); //myPastDate is now 8 days in the past
use moment.js

