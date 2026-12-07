==============================
 Javascript Remove Element By Id Code Example  
==============================
//removing element by ID  var element = document.getElementById("myElementID");      element.parentNode.removeChild(element);
var colors = ["red","blue","car","green"];  var carIndex = colors.indexOf("car");//get  "car" index  //remove car from the colors array  colors.splice(carIndex, 1); // colors = ["red","blue","green"]
  
==============================
276 at  Mon Oct 11 2021 12:22:25 GMT+0100 (GMT+01:00)
==============================
