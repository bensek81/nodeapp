==============================
 javascript loop through array  
==============================
var data = [1, 2, 3, 4, 5, 6];  // traditional for loop for(let i=0; i<=data.length; i++) {   console.log(data[i])  // 1 2 3 4 5 6 }  // using for...of for(let i of data) { 	console.log(i) // 1 2 3 4 5 6 }  // using for...in for(let i in data) {   	console.log(i) // Prints indices for array elements 	console.log(data[i]) // 1 2 3 4 5 6 }  // using forEach data.forEach((i) => {   console.log(i) // 1 2 3 4 5 6 }) // NOTE ->  forEach method is about 95% slower than the traditional for loop  // using map data.map((i) => {   console.log(i) // 1 2 3 4 5 6 })
var colors = ["red","blue","green"];  for (var i = 0; i < colors.length; i++) {      console.log(colors[i]);  }
var colors = ["red","blue","green"]; colors.forEach(function(color) {   console.log(color); });
const myArray = ['foo', 'bar'];  myArray.forEach(x => console.log(x));  //or  for(let i = 0; i < myArray.length; i++) {   console.log(myArray[i]); } 
var myStringArray = ["hey","World"]; var arrayLength = myStringArray.length; for (var i = 0; i < arrayLength; i++) {     console.log(myStringArray[i]);     //Do something }
const numbers = [1, 2, 3, 4] numbers.forEach(number => { 	console.log(number); }  for (let i = 0; i < number.length; i++) { 	console.log(numbers[i]); }
let array = ['Item 1', 'Item 2', 'Item 3'];  for (let item of array) {   console.log(item); }
let my_array = [1, 2, 3, 4, 5];  // standard for loop for(let i = 0; i < my_array.length; i++) {   console.log(my_array[i])  // 1 2 3 4 5 6 }  // for and of method for(let i of my_array) { 	console.log(i) }  /* Results: 1 2 3 4 5 1 2 3 4 5 (From both methods) */
const array1 = ['a', 'b', 'c'];  array1.forEach(element => console.log(element));
var numbers = [1, 2, 3, 4, 5]; numbers.forEach((Element) => console.log(Element));
  
==============================
2443 at  Tue Oct 12 2021 13:30:17 GMT+0100 (GMT+01:00)
==============================
