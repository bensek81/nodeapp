==============================
 javascript remove element from array  
==============================
var colors = ["red","blue","car","green"];  var carIndex = colors.indexOf("car");//get  "car" index  //remove car from the colors array  colors.splice(carIndex, 1); // colors = ["red","blue","green"]
var data = [1, 2, 3];  // remove a specific value // splice(starting index, how many values to remove); data = data.splice(1, 1); // data = [1, 3];  // remove last element data = data.pop(); // data = [1, 2];
var colors = ["red","blue","car","green"]; var carIndex = colors.indexOf("car");//get  "car" index //remove car from the colors array colors.splice(carIndex, 1); // colors = ["red","blue","green"]
const cars = ['farrari', 'Ice Cream'/* It is not an car */, 'tata', 'BMW']  //to remove a specific element cars.splice(colors.indexOf('Ice Cream'), 1);  //to remove the last element cars.pop();
          var ar = [1, 2, 3, 4, 5, 6];          ar.pop(); // returns 6          console.log( ar ); // [1, 2, 3, 4, 5] 
> let array = ["a", "b", "c"]; > let index = 1; > array.splice(index, 1); [ 'b' ] > array; [ 'a', 'c' ]
  
==============================
2566 at  Tue Oct 12 2021 13:30:29 GMT+0100 (GMT+01:00)
==============================
