==============================
 trim comma in javascript  
==============================
let myString = "string,with,trailing,comma,";  // remove the last character of the string (regardless of what it is) myString.substr(0, myString.length-1)  // remove only a comma if it appears at the end of the string myString.replace(/,$/, "");
  
==============================
4565 at  Tue Oct 12 2021 13:33:52 GMT+0100 (GMT+01:00)
==============================
