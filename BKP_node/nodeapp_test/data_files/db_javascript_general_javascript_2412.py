==============================
 javascript iterate object  
==============================
let obj = { 	key1: "value1", 	key2: "value2", 	key3: "value3", 	key4: "value4", } Object.entries(obj).forEach(([key, value]) => { 	console.log(key, value); });
Object.keys(obj).forEach(function(key) {   console.log(key, obj[key]); });
let person={  	first_name:"johnny",   	last_name: "johnson", 	phone:"703-3424-1111" }; for (let i in person) {   let t = person[i]   	console.log(i,":",t); }
const person = { 	firstName: 'John', 	lastName: 'Doe',   	email: 'john.doe@example.com' }; for (const [key, value] of Object.entries(person)) { 	console.log(`${key}: ${value}`); }  /* 	Explanation -      Object.entries(person) returns: [["firstName","John"],["lastName","Doe"],["email","john.doe@example.com"]]     We can use an ES6 'for-of' loop to interate over it. Each iteration gets an      array where the 0th index is the property name and the 1st index is the      value. We can use ES6 array destructuring to directly extract the values     into separate variables. */
for (let key in yourobject) {    if (yourobject.hasOwnProperty(key)) {       console.log(key, yourobject[key]);    } }
const obj = { 0: 'a', 1: 'b', 2: 'c' }; console.log(Object.entries(obj)); // => [ ['0', 'a'], ['1', 'b'], ['2', 'c'] ]  Object.entries(obj).forEach((key, value) => {   console.log(key + ' ' + value); });
  
==============================
2412 at  Tue Oct 12 2021 13:30:14 GMT+0100 (GMT+01:00)
==============================
