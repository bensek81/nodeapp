==============================
 for js  
==============================
var data = [1, 2, 3, 4, 5, 6];  // traditional for loop for(let i=0; i<=data.length; i++) {   console.log(data[i])  // 1 2 3 4 5 6 }  // using for...of for(let i of data) { 	console.log(i) // 1 2 3 4 5 6 }  // using for...in for(let i in data) {   	console.log(i) // Prints indices for array elements 	console.log(data[i]) // 1 2 3 4 5 6 }  // using forEach data.forEach((i) => {   console.log(i) // 1 2 3 4 5 6 }) // NOTE ->  forEach method is about 95% slower than the traditional for loop  // using map data.map((i) => {   console.log(i) // 1 2 3 4 5 6 })
var colors=["red","blue","green"]; for (let i = 0; i < colors.length; i++) {    console.log(colors[i]); }
//for ... in statement  const object = { a: 1, b: 2, c: 3 };  for (const property in object) {   console.log(`${property}: ${object[property]}`); }  // expected output: // "a: 1" // "b: 2" // "c: 3" 
let obj = {   key1: "value1",   key2: "value2",   key3: "value3" }  Object.keys(obj).forEach(key => {     console.log(key, obj[key]); }); // key1 value1 // key2 value2 // key3 value3  // using for in - same output as above for (let key in obj) {   let value = obj[key];   console.log(key, value); }
for (var property in object) {   if (object.hasOwnProperty(property)) {     // Do things here   } } 
let str = '';  for (let i = 0; i < 9; i++) {   str = str + i; }  console.log(str); // expected output: "012345678" 
  
==============================
1252 at  Tue Oct 12 2021 13:28:15 GMT+0100 (GMT+01:00)
==============================
