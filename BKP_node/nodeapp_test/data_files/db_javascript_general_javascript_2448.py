==============================
 javascript loop through objec  
==============================
Object.entries(obj).forEach(     ([key, value]) => console.log(key, value) );
// Looping through arrays created from Object.keys const keys = Object.keys(fruits) for (const key of keys) {   console.log(key) }  // Results: // apple // orange // pear 
var person={   	first_name:"johnny",    	last_name: "johnson",  	phone:"703-3424-1111"  };  for (var property in person) {    	console.log(property,":",person[property]);  }
var p = {     "p1": "value1",     "p2": "value2",     "p3": "value3" };  for (var key in p) {     if (p.hasOwnProperty(key)) {         console.log(key + " -> " + p[key]);     } }
  
==============================
2448 at  Tue Oct 12 2021 13:30:17 GMT+0100 (GMT+01:00)
==============================
