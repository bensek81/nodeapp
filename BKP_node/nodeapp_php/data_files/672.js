672

Mon Oct 04 2021 19:25:12 GMT+0100 (GMT+01:00)

  code-examples  javascript  how do you remove a remove element from array in javascript  ?

var colors = ["red", "blue", "car", "green"];
var carIndex = colors.indexOf("car"); //get  "car" index  //remove car from the colors array  colors.splice(carIndex, 1); // colors = ["red","blue","green"]

