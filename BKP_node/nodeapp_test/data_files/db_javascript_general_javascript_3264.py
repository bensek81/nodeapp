==============================
 js iterate object  
==============================
let obj = { 	key1: "value1", 	key2: "value2", 	key3: "value3", 	key4: "value4", } Object.entries(obj).forEach(([key, value]) => { 	console.log(key, value); });
var person={   	first_name:"johnny",    	last_name: "johnson",  	phone:"703-3424-1111"  };  for (var property in person) {    	console.log(property,":",person[property]);  }
let person={  	first_name:"johnny",   	last_name: "johnson", 	phone:"703-3424-1111" }; for (let i in person) {   let t = person[i]   	console.log(i,":",t); }
var obj = {   first: "John",   last: "Doe" };  // //	Visit non-inherited enumerable keys // Object.keys(obj).forEach(function(key) {    console.log(key, obj[key]);  });
let obj = {   key1: "value1",   key2: "value2",   key3: "value3" }  Object.keys(obj).forEach(key => {   let value = obj[key];   //use key and value here });
const person = { 	firstName: 'John', 	lastName: 'Doe',   	email: 'john.doe@example.com' }; for (const [key, value] of Object.entries(person)) { 	console.log(`${key}: ${value}`); }  /* 	Explanation -      Object.entries(person) returns: [["firstName","John"],["lastName","Doe"],["email","john.doe@example.com"]]     We can use an ES6 'for-of' loop to interate over it. Each iteration gets an      array where the 0th index is the property name and the 1st index is the      value. We can use ES6 array destructuring to directly extract the values     into separate variables. */
  
==============================
3264 at  Tue Oct 12 2021 13:31:39 GMT+0100 (GMT+01:00)
==============================
