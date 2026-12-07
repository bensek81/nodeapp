1973

Mon Oct 04 2021 19:28:14 GMT+0100 (GMT+01:00)

  code-examples  javascript  string split last slash in js get previous results  ?

var str = "var1/var2/var3";
var rest = str.substring(0, str.lastIndexOf("/") + 1);
var last = str.substring(str.lastIndexOf("/") + 1, str.length);
console.log(rest);
console.log(last);

