==============================
 javascript sum array values by key  
==============================
var array = [   {name: "Peter", age: 43},   {name: "John", age: 32},   {name: "Jake", age: 21} ];  array.reduce(function(sum, current) {   return sum + current.age; }, 0); // 43 + 32 + 21 = 96
  
==============================
2700 at  Tue Oct 12 2021 13:30:43 GMT+0100 (GMT+01:00)
==============================
