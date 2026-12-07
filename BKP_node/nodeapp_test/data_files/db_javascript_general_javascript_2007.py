==============================
 iterate object javascript  
==============================
let obj = { 	key1: "value1", 	key2: "value2", 	key3: "value3", 	key4: "value4", } Object.entries(obj).forEach(([key, value]) => { 	console.log(key, value); });
var person={   	first_name:"johnny",    	last_name: "johnson",  	phone:"703-3424-1111"  };  for (var property in person) {    	console.log(property,":",person[property]);  }
Object.entries(obj).forEach(([key, value]) => { 	console.log(key, value); });
let person={  	first_name:"johnny",   	last_name: "johnson", 	phone:"703-3424-1111" }; for (let i in person) {   let t = person[i]   	console.log(i,":",t); }
const object1 = {   a: 'somestring',   b: 42 }; for (let [key, value] of Object.entries(object1)) {   console.log(`${key}: ${value}`); } // expected output: // "a: somestring" // "b: 42" // order is not guaranteed
const object = {a: 1, b: 2, c: 3};  for (const property in object) {   console.log(`${property}: ${object[property]}`); }
  
==============================
2007 at  Tue Oct 12 2021 13:29:31 GMT+0100 (GMT+01:00)
==============================
