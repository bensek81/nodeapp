==============================
 javascript startswith  
==============================
var str = "Hello world, welcome to the universe."; var n = str.startsWith("Hello");
const str = "Saturday night plans"; const res = str.startsWith("Sat"); console.log(res); //> true
const str1 = 'Saturday night plans';  console.log(str1.startsWith('Sat')); // expected output: true  console.log(str1.startsWith('Sat', 3)); // expected output: false 
//checks if a string starts with a word  function startsWith(str, word) {      return str.lastIndexOf(word, 0) === 0;  }  startsWith("Welcome to earth.","Welcome"); //true
const s = 'I am going to become a FULL STACK JS Dev with Coderslang';  console.log(s.startsWith('I am'));             // true console.log(s.startsWith('You are'));          // false
if (!String.prototype.startsWith) {     Object.defineProperty(String.prototype, 'startsWith', {         value: function(search, rawPos) {             var pos = rawPos > 0 ? rawPos|0 : 0;             return this.substring(pos, pos + search.length) === search;         }     }); } 
  
==============================
2675 at  Tue Oct 12 2021 13:30:40 GMT+0100 (GMT+01:00)
==============================
