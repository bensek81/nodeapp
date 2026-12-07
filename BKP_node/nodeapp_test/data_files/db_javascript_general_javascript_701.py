==============================
 check if string starts with javascript  
==============================
var str = "Hello world, welcome to the universe."; var n = str.startsWith("Hello");
var str = "Hello world, welcome to the universe."; var n = str.startsWith("Hello");//true
const str = "Saturday night plans"; const res = str.startsWith("Sat"); console.log(res); //> true
//checks if a string starts with a word  function startsWith(str, word) {      return str.lastIndexOf(word, 0) === 0;  }  startsWith("Welcome to earth.","Welcome"); //true
  
==============================
701 at  Tue Oct 12 2021 13:27:14 GMT+0100 (GMT+01:00)
==============================
