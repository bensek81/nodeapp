==============================
 get highest value in array of object javascript  
==============================
Math.max.apply(Math, array.map(function(o) { return o.y; }))
var obj = {a: 1, b: 2, undefined: 1};  Object.keys(obj).reduce((a, b) => obj[a] > obj[b] ? a : b);
Math.max.apply(Math, array.map(function(o) { return o.y; })) 
Math.max(...arr.map({ value } => value));
  
==============================
1373 at  Tue Oct 12 2021 13:28:28 GMT+0100 (GMT+01:00)
==============================
