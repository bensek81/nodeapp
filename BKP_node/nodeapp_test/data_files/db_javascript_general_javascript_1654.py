==============================
 how to find index of max number in js  
==============================
var a = [0, 21, 22, 7]; var indexOfMaxValue = a.reduce((iMax, x, i, arr) => x > arr[iMax] ? i : iMax, 0);  document.write("indexOfMaxValue = " + indexOfMaxValue); // prints "indexOfMaxValue = 2"
  
==============================
1654 at  Tue Oct 12 2021 13:28:56 GMT+0100 (GMT+01:00)
==============================
