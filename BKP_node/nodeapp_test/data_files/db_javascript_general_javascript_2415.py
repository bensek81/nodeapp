==============================
 javascript iterate over object  
==============================
Object.entries(obj).forEach(     ([key, value]) => console.log(key, value) );
// object to loop through let obj = { first: "John", last: "Doe" };  // loop through object and log each key and value pair //ECMAScript 5 Object.keys(obj).forEach(function(key) {     console.log(key, obj[key]); });  //ECMAScript 6 for (const key of Object.keys(obj)) {     console.log(key, obj[key]); }  //ECMAScript 8 Object.entries(obj).forEach(     ([key, value]) => console.log(key, value) );  // OUTPUT /*    first John    last Doe */
// Looping through arrays created from Object.keys const keys = Object.keys(fruits) for (const key of keys) {   console.log(key) }  // Results: // apple // orange // pear 
var obj = { first: "John", last: "Doe" };  Object.keys(obj).forEach(function(key) {     console.log(key, obj[key]); });
var person={   	first_name:"johnny",    	last_name: "johnson",  	phone:"703-3424-1111"  };  for (var property in person) {    	console.log(property,":",person[property]);  }
for (variable in object)   statement
  
==============================
2415 at  Tue Oct 12 2021 13:30:14 GMT+0100 (GMT+01:00)
==============================
