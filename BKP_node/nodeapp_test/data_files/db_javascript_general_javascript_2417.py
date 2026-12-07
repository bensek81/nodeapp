==============================
 javascript iterate through object properties  
==============================
let obj = {   key1: "value1",   key2: "value2",   key3: "value3" }  Object.keys(obj).forEach(key => {     console.log(key, obj[key]); }); // key1 value1 // key2 value2 // key3 value3  // using for in - same output as above for (let key in obj) {   let value = obj[key];   console.log(key, value); }
const obj = { a: 1, b: 2 };  Object.keys(obj).forEach(key => { 	console.log("key: ", key);   	console.log("Value: ", obj[key]); } );
var person={   	first_name:"johnny",    	last_name: "johnson",  	phone:"703-3424-1111"  };  for (var property in person) {    	console.log(property,":",person[property]);  }
for (var prop in obj) {     if (Object.prototype.hasOwnProperty.call(obj, prop)) {         // do stuff     } }
  
==============================
2417 at  Tue Oct 12 2021 13:30:14 GMT+0100 (GMT+01:00)
==============================
