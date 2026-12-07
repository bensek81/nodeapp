==============================
 javascript for key in object  
==============================
let obj = {   key1: "value1",   key2: "value2",   key3: "value3" }  Object.keys(obj).forEach(key => {     console.log(key, obj[key]); }); // key1 value1 // key2 value2 // key3 value3  // using for in - same output as above for (let key in obj) {   let value = obj[key];   console.log(key, value); }
// iterates over all enumerable properties of an object that are  // keyed by strings (ignoring ones keyed by Symbols),  // including inherited enumerable properties.  const object = { a: 1, b: 2, c: 3 };  for (const property in object) {   console.log(`${property}: ${object[property]}`); }  // expected output: // "a: 1" // "b: 2" // "c: 3"
const obj = { a: 1, b: 2 };  Object.keys(obj).forEach(key => { 	console.log("key: ", key);   	console.log("Value: ", obj[key]); } );
var person={   	first_name:"johnny",    	last_name: "johnson",  	phone:"703-3424-1111"  };  for (var property in person) {    	console.log(property,":",person[property]);  }
for (const [key, value] of Object.entries(object1)) {   console.log(`${key}: ${value}`); } 
const object1 = {   a: 'somestring',   b: 42,   c: false };  console.log(Object.keys(object1)); // expected output: Array ["a", "b", "c"]
  
==============================
2281 at  Tue Oct 12 2021 13:30:00 GMT+0100 (GMT+01:00)
==============================
