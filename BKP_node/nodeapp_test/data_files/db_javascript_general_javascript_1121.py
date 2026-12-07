==============================
 es6 loop through object  
==============================
for (var [key, value] of phoneBookMap) {   console.log(key + "'s phone number is: " + value); } 
const object = {a: 1, b: 2, c: 3};  for (const property in object) {   console.log(`${property}: ${object[property]}`); }
const obj = {   a: "aa",   b: "bb",   c: "cc", }; //This for loop will loop through all keys in the object. // You can get the value by calling the key on the object with "[]" for(let key in obj) {   console.log(key);   console.log(obj[key]); }  //This will return the following: // a // aa // b // bb // c // cc
for (let key in yourobject) {    if (yourobject.hasOwnProperty(key)) {       console.log(key, yourobject[key]);    } } 
  
==============================
1121 at  Tue Oct 12 2021 13:27:59 GMT+0100 (GMT+01:00)
==============================
