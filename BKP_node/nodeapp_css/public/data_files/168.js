168

Tue Oct 12 2021 11:50:14 GMT+0000 (temps universel coordonné)

 How to Make a Loop in javascript

var colors = ["red", "blue", "green"];
for (let i = 0; i < colors.length; i++) {
    console.log(colors[i]);
}
for (var i; i < 10; i++) {}
let array = ['Item 1', 'Item 2', 'Item 3']; // Here's 4 different ways for (let index = 0; index < array.length; index++) {   console.log(array[index]); }  for (let index in array) {   console.log(array[index]); }  for (let value of array) {   console.log(value); // Will each value in array }  array.forEach((value, index) => {   console.log(index); // Will log each index   console.log(value); // Will log each value });
let array = ['Item 1', 'Item 2', 'Item 3'];
for (let index = 0; index < array.length; index++) {
    console.log("index", index);
    console.log("array item", array[index]);
}
// infinite for loop for(let i = 1; i > 0; i++) {     // block of code }
for (let i = 0; i < cars.length; i++) {
    text += cars[i] + "<br>";
}

