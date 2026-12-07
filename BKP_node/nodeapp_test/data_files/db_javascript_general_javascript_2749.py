==============================
 javascript word start with  
==============================
const str = "Saturday night plans"; const res = str.startsWith("Sat"); console.log(res); //> true
//checks if a string starts with a word  function startsWith(str, word) {      return str.lastIndexOf(word, 0) === 0;  }  startsWith("Welcome to earth.","Welcome"); //true
  
==============================
2749 at  Tue Oct 12 2021 13:30:48 GMT+0100 (GMT+01:00)
==============================
