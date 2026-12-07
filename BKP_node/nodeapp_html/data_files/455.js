455

Mon Oct 04 2021 19:24:48 GMT+0100 (GMT+01:00)

  code-examples  javascript  disregard empty field in array  ?

var colors = ["red", "blue", , null, undefined, , "green"]; //remove null and undefined elements from colors  var realColors = colors.filter(function (e) {return e != null;});  console.log(realColors);

