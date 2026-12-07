1076

Mon Oct 04 2021 19:26:04 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript hwo to return largest value with index  ?

var a = [0, 21, 22, 7];
var indexOfMaxValue = a.reduce((iMax, x, i, arr) => x > arr[iMax] ? i : iMax, 0);
document.write("indexOfMaxValue = " + indexOfMaxValue); // prints "indexOfMaxValue = 2"
arr.indexOf(Math.max(...arr))

