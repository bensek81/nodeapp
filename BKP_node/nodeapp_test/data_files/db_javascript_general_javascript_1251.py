==============================
 for in js  
==============================
var colors=["red","blue","green"]; for (let i = 0; i < colors.length; i++) {    console.log(colors[i]); }
//for ... in statement  const object = { a: 1, b: 2, c: 3 };  for (const property in object) {   console.log(`${property}: ${object[property]}`); }  // expected output: // "a: 1" // "b: 2" // "c: 3" 
let obj = {   key1: "value1",   key2: "value2",   key3: "value3" }  Object.keys(obj).forEach(key => {     console.log(key, obj[key]); }); // key1 value1 // key2 value2 // key3 value3  // using for in - same output as above for (let key in obj) {   let value = obj[key];   console.log(key, value); }
var i; //defines i for (i = 0; i < 5; i++) { //starts loop   console.log("The Number Is: " + i); //What ever you want }; //ends loop //Or: console.log("The Number Is: " + 0); console.log("The Number Is: " + 1); console.log("The Number Is: " + 2); console.log("The Number Is: " + 3); console.log("The Number Is: " + 4); //They do the same thing! //Hope I helped!
for (var i; i < 10; i++) {    }
const obj = { a: 1, b: 2 };  Object.keys(obj).forEach(key => { 	console.log("key: ", key);   	console.log("Value: ", obj[key]); } );
  
==============================
1251 at  Tue Oct 12 2021 13:28:15 GMT+0100 (GMT+01:00)
==============================
