==============================
 loop array javascript  
==============================
var colors = ["red","blue","green"];  for (var i = 0; i < colors.length; i++) {      console.log(colors[i]);  }
let array = ['Item 1', 'Item 2', 'Item 3'];  // Here's 4 different ways for (let index = 0; index < array.length; index++) {   console.log(array[index]); }  for (let index in array) {   console.log(array[index]); }  for (let value of array) {   console.log(value); // Will log value in array }  array.forEach((value, index) => {   console.log(index); // Will log each index   console.log(value); // Will log each value });
var colors = ['red', 'green', 'blue']; 	 	colors.forEach((color, colorIndex) => {      console.log(colorIndex + ". " + color);      });
var txt = ""; var numbers = [45, 4, 9, 16, 25];  numbers.forEach(function(value, index, array) {   txt = txt + value + "<br>"; }); 
let colors = ['red', 'green', 'blue']; for (const color of colors){     console.log(color); }
var colors = ["red", "green", "blue"]; for(var i = 0; i < colors.length; i++){ 	console.log(colors[i]); }
  
==============================
3494 at  Tue Oct 12 2021 13:32:05 GMT+0100 (GMT+01:00)
==============================
