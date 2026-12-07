==============================
 loop an object in javascript  
==============================
Object.entries(obj).forEach(     ([key, value]) => console.log(key, value) );
// object to loop through let obj = { first: "John", last: "Doe" };  // loop through object and log each key and value pair //ECMAScript 5 Object.keys(obj).forEach(function(key) {     console.log(key, obj[key]); });  //ECMAScript 6 for (const key of Object.keys(obj)) {     console.log(key, obj[key]); }  //ECMAScript 8 Object.entries(obj).forEach(     ([key, value]) => console.log(key, value) );  // OUTPUT /*    first John    last Doe */
// Looping through arrays created from Object.keys const keys = Object.keys(fruits) for (const key of keys) {   console.log(key) }  // Results: // apple // orange // pear 
let obj = {   key1: "value1",   key2: "value2",   key3: "value3" }  Object.keys(obj).forEach(key => {     console.log(key, obj[key]); }); // key1 value1 // key2 value2 // key3 value3  // using for in - same output as above for (let key in obj) {   let value = obj[key];   console.log(key, value); }
var obj = { first: "John", last: "Doe" };  Object.keys(obj).forEach(function(key) {     console.log(key, obj[key]); });
var p = {     "p1": "value1",     "p2": "value2",     "p3": "value3" };  for (var key in p) {     if (p.hasOwnProperty(key)) {         console.log(key + " -> " + p[key]);     } }
  
==============================
3491 at  Tue Oct 12 2021 13:32:05 GMT+0100 (GMT+01:00)
==============================
