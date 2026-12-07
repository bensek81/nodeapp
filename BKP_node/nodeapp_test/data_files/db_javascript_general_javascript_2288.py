==============================
 javascript foreach object key  
==============================
const obj = {   name: 'Jean-Luc Picard',   rank: 'Captain' };  // Prints "name Jean-Luc Picard" followed by "rank Captain" Object.keys(obj).forEach(key => {   console.log(key, obj[key]); });
var person={   	first_name:"johnny",    	last_name: "johnson",  	phone:"703-3424-1111"  };  for (var property in person) {    	console.log(property,":",person[property]);  }
Object.entries(obj).forEach(([key, value]) => { 	console.log(key, value); });
/* Answer to: "foreach object javascript" */  const games = {   "Fifa": "232",   "Minecraft": "476"   "Call of Duty": "182" };  Object.keys(games).forEach((item, index, array) => {   let msg = `There is a game called ${item} and it has sold ${games[item]} million copies.`;   console.log(msg); });  /*   The foreach statement can be used in many ways and with object can make   development a lot easier.      A link for for more information on this can be found below and in the source:   https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach */
const object1 = {   a: 'somestring',   b: 42 }; for (let [key, value] of Object.entries(object1)) {   console.log(`${key}: ${value}`); } // expected output: // "a: somestring" // "b: 42" // order is not guaranteed
const object1 = {   a: 'somestring',   b: 42 };  for (let [key, value] of Object.entries(object1)) {   console.log(`${key}: ${value}`); }  // expected output: // "a: somestring" // "b: 42" // order is not guaranteed 
  
==============================
2288 at  Tue Oct 12 2021 13:30:01 GMT+0100 (GMT+01:00)
==============================
