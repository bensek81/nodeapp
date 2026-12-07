==============================
 javascript check if object is object  
==============================
let myObject = { 	firstname: 'harry',   	lastname: 'potter' } //check the typeof if, boolean, object, string etc... console.log(typeof myObject); if(typeof myObject === 'object') { 	console.log('this is object'); }
function isObject(element) {   return Object.getPrototypeOf(element) === Object.getPrototypeOf(new Object()); }
obj = { 	"data": 123 } arr = [ 	"data",  	123 ]  function obj_or_arr(val) { 	if (typeof val === "object") { // return if is not array or object 		try { 			for(x of val)  // is no errors happens here is an array 				break; 			return "array"; 		} catch { 			return "object"; // if there was an error is an object 		} 	} else return false;  }  console.log(obj_or_arr(obj)) // object console.log(obj_or_arr(arr)) // array console.log(obj_or_arr(123)) // false console.log(obj_or_arr("hello world")) // false console.log(obj_or_arr(true)) // false console.log(obj_or_arr(false)) // false 
typeof yourVariable === 'object' // true if it's an object or if it's NULL.  // if you want to exclude NULL typeof yourVariable === 'object' && yourVariable !== null
//checks if is object, null val returns false  function isObject(val) {      if (val === null) { return false;}      return ( (typeof val === 'function') || (typeof val === 'object') );  }  var person = {"name":"Boby Snark"};  isObject(person);//true
  
==============================
2138 at  Tue Oct 12 2021 13:29:45 GMT+0100 (GMT+01:00)
==============================
