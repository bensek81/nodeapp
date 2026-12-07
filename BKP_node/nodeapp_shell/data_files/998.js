998

Mon Oct 04 2021 19:25:50 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript date 3 months ago  ?

var d = new Date();
d.setMonth(d.getMonth() - 3);
var someDate = new Date(); // add arguments as needed someDate.setTime(someDate.getTime() - 3*28*24*60*60); // assumes the definition of "one month" to be "four weeks".

