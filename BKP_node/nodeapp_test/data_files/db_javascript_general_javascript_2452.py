==============================
 javascript loop through object values  
==============================
var p = {     "p1": "value1",     "p2": "value2",     "p3": "value3" };  // for-in for (var key in p) {     if (p.hasOwnProperty(key)) {         console.log(key + " -> " + p[key]);     } }  // for-of with Object.keys() for (var key of Object.keys(p)) {     console.log(key + " -> " + p[key]) }  // Object.entries() for (let [key, value] of Object.entries(p)) {   console.log(`${key}: ${value}`); }
var person={   	first_name:"johnny",    	last_name: "johnson",  	phone:"703-3424-1111"  };  for (var property in person) {    	console.log(property,":",person[property]);  }
var myObj = {foo: "bar", baz: "baz"}; Object.values(myObj).map((val) => { console.log(val); }) // "bar" "baz"
const object = {a: 1, b: 2, c: 3};  for (const property in object) {   console.log(`${property}: ${object[property]}`); }
for (var prop in obj) {     if (Object.prototype.hasOwnProperty.call(obj, prop)) {         // do stuff     } }
for (var prop in obj) {     if (Object.prototype.hasOwnProperty.call(obj, prop)) {         // do stuff     } } 
  
==============================
2452 at  Tue Oct 12 2021 13:30:18 GMT+0100 (GMT+01:00)
==============================
