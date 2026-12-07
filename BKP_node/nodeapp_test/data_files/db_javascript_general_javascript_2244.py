==============================
 javascript do arrays intersect  
==============================
let intersection = arrA.filter(x => arrB.includes(x));
function getArraysIntersection(a1,a2){      return  a1.filter(function(n) { return a2.indexOf(n) !== -1;});  }  var colors1 = ["red","blue","green"];  var colors2 = ["red","yellow","blue"];  var intersectingColors=getArraysIntersection(colors1, colors2); //["red", "blue"]    
  
==============================
2244 at  Tue Oct 12 2021 13:29:55 GMT+0100 (GMT+01:00)
==============================
