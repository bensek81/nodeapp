==============================
 javascript array remove element  
==============================
//Remove specific value by index array.splice(index, 1);
var colors = ["red","blue","car","green"];  var carIndex = colors.indexOf("car");//get  "car" index  //remove car from the colors array  colors.splice(carIndex, 1); // colors = ["red","blue","green"]
var data = [1, 2, 3];  // remove a specific value // splice(starting index, how many values to remove); data = data.splice(1, 1); // data = [1, 3];  // remove last element data = data.pop(); // data = [1, 2];
const index = array.indexOf(item); if (index !== -1) array.splice(index, 1);
var colors = ["red","blue","car","green"]; var carIndex = colors.indexOf("car");//get  "car" index //remove car from the colors array colors.splice(carIndex, 1); // colors = ["red","blue","green"]
let value = 3  let arr = [1, 2, 3, 4, 5, 3]  arr = arr.filter(item => item !== value)  console.log(arr) // [ 1, 2, 4, 5 ]
  
==============================
2077 at  Tue Oct 12 2021 13:29:38 GMT+0100 (GMT+01:00)
==============================
