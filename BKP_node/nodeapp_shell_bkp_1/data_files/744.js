744

Mon Oct 04 2021 19:25:21 GMT+0100 (GMT+01:00)

  code-examples  javascript  how to find index of max number in js  ?

var a = [0, 21, 22, 7];
var indexOfMaxValue = a.reduce((iMax, x, i, arr) => x > arr[iMax] ? i : iMax, 0);
document.write("indexOfMaxValue = " + indexOfMaxValue); // prints "indexOfMaxValue = 2"

