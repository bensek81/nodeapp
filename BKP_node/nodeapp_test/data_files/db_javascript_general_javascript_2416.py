==============================
 javascript iterate through object  
==============================
let obj = { 	key1: "value1", 	key2: "value2", 	key3: "value3", 	key4: "value4", } Object.entries(obj).forEach(([key, value]) => { 	console.log(key, value); });
Object.entries(obj).forEach(     ([key, value]) => console.log(key, value) );
// object to loop through let obj = { first: "John", last: "Doe" };  // loop through object and log each key and value pair //ECMAScript 5 Object.keys(obj).forEach(function(key) {     console.log(key, obj[key]); });  //ECMAScript 6 for (const key of Object.keys(obj)) {     console.log(key, obj[key]); }  //ECMAScript 8 Object.entries(obj).forEach(     ([key, value]) => console.log(key, value) );  // OUTPUT /*    first John    last Doe */
// Looping through arrays created from Object.keys const keys = Object.keys(fruits) for (const key of keys) {   console.log(key) }  // Results: // apple // orange // pear 
for (var property in object) {   if (object.hasOwnProperty(property)) {     // Do things here   } } 
var person={   	first_name:"johnny",    	last_name: "johnson",  	phone:"703-3424-1111"  };  for (var property in person) {    	console.log(property,":",person[property]);  }
  
==============================
2416 at  Tue Oct 12 2021 13:30:14 GMT+0100 (GMT+01:00)
==============================
