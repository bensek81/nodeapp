160

Tue Oct 12 2021 12:26:16 GMT+0000 (temps universel coordonné)

 Javascript Remove Element By Id Code Example

//removing element by ID  var element = document.getElementById("myElementID");      element.parentNode.removeChild(element);
var colors = ["red", "blue", "car", "green"];
var carIndex = colors.indexOf("car"); //get  "car" index  //remove car from the colors array  colors.splice(carIndex, 1); // colors = ["red","blue","green"]

