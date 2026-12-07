==============================
 iterate array javascript  
==============================
let array = ['Item 1', 'Item 2', 'Item 3'];  // Here's 4 different ways for (let index = 0; index < array.length; index++) {   console.log(array[index]); }  for (let index in array) {   console.log(array[index]); }  for (let value of array) {   console.log(value); // Will log each value }  array.forEach((value, index) => {   console.log(index); // Will log each index   console.log(value); // Will log each value });
var colors = ["red","blue","green"];  for (var i = 0; i < colors.length; i++) {      console.log(colors[i]);  }
let array = [1,2,3];  for(let element of array){ //iterates over each element, in some cases is necesary to use another type of for 	console.log(element); }
var colors = ['red', 'green', 'blue']; 	 	colors.forEach((color, colorIndex) => {      console.log(colorIndex + ". " + color);      });
const array = ["one", "two", "three"] array.forEach(function (item, index) {   console.log(item, index); });
array = [ 1, 2, 3, 4, 5, 6 ];  for (index = 0; index < array.length; index++) {      console.log(array[index]);  } 
  
==============================
2004 at  Tue Oct 12 2021 13:29:31 GMT+0100 (GMT+01:00)
==============================
