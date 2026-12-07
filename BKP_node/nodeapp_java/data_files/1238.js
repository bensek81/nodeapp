1238

Mon Oct 04 2021 19:26:30 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript word start with  ?

const str = "Saturday night plans";
const res = str.startsWith("Sat");
console.log(res); //> true
//checks if a string starts with a word  function startsWith(str, word) {      return str.lastIndexOf(word, 0) === 0;  }  startsWith("Welcome to earth.","Welcome"); //true

