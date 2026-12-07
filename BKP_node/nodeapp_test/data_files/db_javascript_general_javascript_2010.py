==============================
 iterate through array javascript  
==============================
var data = [1, 2, 3, 4, 5, 6];  // traditional for loop for(let i=0; i<=data.length; i++) {   console.log(data[i])  // 1 2 3 4 5 6 }  // using for...of for(let i of data) { 	console.log(i) // 1 2 3 4 5 6 }  // using for...in for(let i in data) {   	console.log(i) // Prints indices for array elements 	console.log(data[i]) // 1 2 3 4 5 6 }  // using forEach data.forEach((i) => {   console.log(i) // 1 2 3 4 5 6 }) // NOTE ->  forEach method is about 95% slower than the traditional for loop  // using map data.map((i) => {   console.log(i) // 1 2 3 4 5 6 })
var colors = ["red","blue","green"];  for (var i = 0; i < colors.length; i++) {      console.log(colors[i]);  }
let array = ['Item 1', 'Item 2', 'Item 3'];  // Here's 4 different ways for (let index = 0; index < array.length; index++) {   console.log(array[index]); }  for (let index in array) {   console.log(array[index]); }  for (let value of array) {   console.log(value); // Will log value in array }  array.forEach((value, index) => {   console.log(index); // Will log each index   console.log(value); // Will log each value });
const array = ["one", "two", "three"] array.forEach(function (item, index) {   console.log(item, index); });
foreach ($objects as $obj) {    echo $obj->property; }
for (var key in validation_messages) {     // skip loop if the property is from prototype     if (!validation_messages.hasOwnProperty(key)) continue;      var obj = validation_messages[key];     for (var prop in obj) {         // skip loop if the property is from prototype         if (!obj.hasOwnProperty(prop)) continue;          // your code         alert(prop + " = " + obj[prop]);     } }
  
==============================
2010 at  Tue Oct 12 2021 13:29:32 GMT+0100 (GMT+01:00)
==============================
