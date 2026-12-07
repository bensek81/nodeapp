==============================
 javascript Convert an array of strings to numbers  
==============================
var a = "1,2,3,4";  var b = a.split(',').map(function(item) {     return parseInt(item, 10); });
const toNumbers = arr => arr.map(Number); toNumbers(['1', '2', '3','4']);     // [1, 2, 3, 4]
// CONVERT ARRAY STRING TO ARRAY NUMBER const arrStr = ["1", "3", "5", "9"]; const nuevo = arrStr.map((i) => Number(i)); console.log(nuevo); // [1,3,5,9];
  
==============================
2045 at  Tue Oct 12 2021 13:29:35 GMT+0100 (GMT+01:00)
==============================
