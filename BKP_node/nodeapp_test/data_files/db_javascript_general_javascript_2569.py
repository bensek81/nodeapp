==============================
 javascript remove from array by index  
==============================
//Remove specific value by index array.splice(index, 1);
var colors = ["red","blue","car","green"];  var carIndex = colors.indexOf("car");//get  "car" index  //remove car from the colors array  colors.splice(carIndex, 1); // colors = ["red","blue","green"]
var data = [1, 2, 3];  // remove a specific value // splice(starting index, how many values to remove); data = data.splice(1, 1); // data = [1, 3];  // remove last element data = data.pop(); // data = [1, 2];
var colors = ["red","blue","car","green"]; var carIndex = colors.indexOf("car");//get  "car" index //remove car from the colors array colors.splice(carIndex, 1); // colors = ["red","blue","green"]
const array = [2, 5, 9];  //Get index of the number 5 const index = array.indexOf(5); //Only splice if the index exists if (index > -1) {   //Splice the array   array.splice(index, 1); }  //array = [2, 9] console.log(array); 
var arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0]; var removed = arr.splice(2,2); /* removed === [3, 4] arr === [1, 2, 5, 6, 7, 8, 9, 0] */
  
==============================
2569 at  Tue Oct 12 2021 13:30:30 GMT+0100 (GMT+01:00)
==============================
