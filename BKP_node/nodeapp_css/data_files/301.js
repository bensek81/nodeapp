301

Mon Oct 04 2021 19:24:30 GMT+0100 (GMT+01:00)

  code-examples  javascript  check if string starts with javascript  ?

var str = "Hello world, welcome to the universe.";
var n = str.startsWith("Hello");
var str = "Hello world, welcome to the universe.";
var n = str.startsWith("Hello"); //true
const str = "Saturday night plans";
const res = str.startsWith("Sat");
console.log(res); //> true
//checks if a string starts with a word  function startsWith(str, word) {      return str.lastIndexOf(word, 0) === 0;  }  startsWith("Welcome to earth.","Welcome"); //true

