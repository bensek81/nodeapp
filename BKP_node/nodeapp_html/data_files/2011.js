2011

Mon Oct 04 2021 19:28:19 GMT+0100 (GMT+01:00)

  code-examples  javascript  trim comma in javascript  ?

let myString = "string,with,trailing,comma,"; // remove the last character of the string (regardless of what it is) myString.substr(0, myString.length-1)  // remove only a comma if it appears at the end of the string myString.replace(/,$/, "");

