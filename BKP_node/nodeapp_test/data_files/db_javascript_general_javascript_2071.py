==============================
 javascript array find highest value of array of objects by key  
==============================
var peopleData = [     { name: "Paul", height: 180, age: 21 },     { name: "Johnny", height: 198, age: 43 },     { name: "Brad", height: 172, age: 49 },     { name: "Dwayne", height: 166, age: 15 } ];  //Find biggest height number var maxHeight = 0;  for (var i = 0; i < heights.length; i++) {     if (peopleData[i].height > maxHeight) {         maxHeight = peopleData[i].height;     } }
Math.max.apply(Math, array.map(function(o) { return o.y; }))
  
==============================
2071 at  Tue Oct 12 2021 13:29:38 GMT+0100 (GMT+01:00)
==============================
