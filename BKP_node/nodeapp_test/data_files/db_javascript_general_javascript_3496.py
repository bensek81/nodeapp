==============================
 loop over keys in object javascript  
==============================
Object.entries(obj).forEach(     ([key, value]) => console.log(key, value) );
Object.keys(obj).forEach(function(key) {   console.log(key, obj[key]); });
for (var property in object) {   if (object.hasOwnProperty(property)) {     // Do things here   } } 
var obj = { first: "John", last: "Doe" };  Object.keys(obj).forEach(function(key) {     console.log(key, obj[key]); });
var person={   	first_name:"johnny",    	last_name: "johnson",  	phone:"703-3424-1111"  };  for (var property in person) {    	console.log(property,":",person[property]);  }
const fruits = { apple: 28, orange: 17 }  for(key in fruits){ 	console.log(key) }
  
==============================
3496 at  Tue Oct 12 2021 13:32:05 GMT+0100 (GMT+01:00)
==============================
