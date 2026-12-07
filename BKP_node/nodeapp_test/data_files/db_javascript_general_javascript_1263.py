==============================
 foreach object js  
==============================
const students = {   adam: {age: 20},   kevin: {age: 22}, };  Object.entries(students).forEach(student => {   // key: student[0]   // value: student[1]   console.log(`Student: ${student[0]} is ${student[1].age} years old`); }); /* Output: Student: adam is 20 years old Student: kevin is 22 years old */
const obj = {   name: 'Jean-Luc Picard',   rank: 'Captain' };  // Prints "name Jean-Luc Picard" followed by "rank Captain" Object.keys(obj).forEach(key => {   console.log(key, obj[key]); });
const obj = {   name: 'Jean-Luc Picard',   rank: 'Captain' };  // Prints "name Jean-Luc Picard" followed by "rank Captain" Object.entries(obj).forEach(entry => {   const [key, value] = entry;   console.log(key, value); });
/* Answer to: "foreach object javascript" */  const games = {   "Fifa": "232",   "Minecraft": "476"   "Call of Duty": "182" };  Object.keys(games).forEach((item, index, array) => {   let msg = `There is a game called ${item} and it has sold ${games[item]} million copies.`;   console.log(msg); });  /*   The foreach statement can be used in many ways and with object can make   development a lot easier.      A link for for more information on this can be found below and in the source:   https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach */
const list = {   key: "value",   name: "lauren",   email: "lauren@notreally.com",   age: 30 };  // Object.keys returns an array of the keys // for the object passed in as an argument.  Object.keys(list).forEach(val => {   let key = val;   let value = list[val];   console.log(`${key} : ${value}`); });  // Returns: // "key : value" // "name : lauren"; // "email : lauren@notreally.com" // "age : 30" 
const object1 = {   a: 'somestring',   b: 42 }; for (let [key, value] of Object.entries(object1)) {   console.log(`${key}: ${value}`); } // expected output: // "a: somestring" // "b: 42" // order is not guaranteed
  
==============================
1263 at  Tue Oct 12 2021 13:28:16 GMT+0100 (GMT+01:00)
==============================
