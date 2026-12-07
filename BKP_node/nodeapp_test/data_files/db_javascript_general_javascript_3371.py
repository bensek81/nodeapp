==============================
 js start with  
==============================
const str = 'Linux is great'; console.log(str.startsWith('Linux is'));// true console.log(str.startsWith('Windows is'));// false console.log(str.startsWith('ux is', 3));// true
var str = "Hello world, welcome to the universe."; var n = str.startsWith("Hello");
//checks if a string starts with a word  function startsWith(str, word) {      return str.lastIndexOf(word, 0) === 0;  }  startsWith("Welcome to earth.","Welcome"); //true
  
==============================
3371 at  Tue Oct 12 2021 13:31:50 GMT+0100 (GMT+01:00)
==============================
