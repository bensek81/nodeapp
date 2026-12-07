66

Mon Oct 04 2021 19:24:03 GMT+0100 (GMT+01:00)

  code-examples  javascript  Javascript Remove Element By Id Code Example  ?

//removing element by ID  var element = document.getElementById("myElementID");      element.parentNode.removeChild(element);
var colors = ["red", "blue", "car", "green"];
var carIndex = colors.indexOf("car"); //get  "car" index  //remove car from the colors array  colors.splice(carIndex, 1); // colors = ["red","blue","green"]

