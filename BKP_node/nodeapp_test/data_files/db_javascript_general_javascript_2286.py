==============================
 javascript foreach key value  
==============================
myObject ={a:1,b:2,c:3}  //es6 Object.entries(myObject).forEach(([key, value]) => {   console.log(key , value); // key ,value });  //es7 Object.keys(myObject).forEach(key => {     console.log(key , myObject[key]) // key , value })
const obj = {   name: 'Jean-Luc Picard',   rank: 'Captain' };  // Prints "name Jean-Luc Picard" followed by "rank Captain" Object.keys(obj).forEach(key => {   console.log(key, obj[key]); });
const object1 = {   a: 'somestring',   b: 42 }; for (let [key, value] of Object.entries(object1)) {   console.log(`${key}: ${value}`); } // expected output: // "a: somestring" // "b: 42" // order is not guaranteed
const object1 = {   a: 'somestring',   b: 42 };  for (let [key, value] of Object.entries(object1)) {   console.log(`${key}: ${value}`); }  // expected output: // "a: somestring" // "b: 42" // order is not guaranteed 
var lunch = { 	sandwich: 'ham', 	snack: 'chips', 	drink: 'soda', 	desert: 'cookie', 	guests: 3, 	alcohol: false, };  Object.keys(lunch).forEach(function (item) { 	console.log(item); // key 	console.log(lunch[item]); // value });  // returns "sandwich", "ham", "snack", "chips", "drink", "soda", "desert", "cookie", "guests", 3, "alcohol", false 
const obj = {   a: "aa",   b: "bb",   c: "cc", }; //This for loop will loop through all keys in the object. // You can get the value by calling the key on the object with "[]" for(let key in obj) {   console.log(key);   console.log(obj[key]); }  //This will return the following: // a // aa // b // bb // c // cc
  
==============================
2286 at  Tue Oct 12 2021 13:30:01 GMT+0100 (GMT+01:00)
==============================
