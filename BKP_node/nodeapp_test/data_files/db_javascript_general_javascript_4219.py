==============================
 remove first 3 characters from string javascript  
==============================
let str = 'Hello';   str = str.slice(1); console.log(str);   /*     Output: ello */ 
var string = "abcd"; console.log(string.substring(3)); //"d"
let str = " hello"; str = str.substring(1);
var oldStr ="Hello";  var newStr = oldStr.substring(1); //remove first character "ello"  
let str = 'Hello';   str = str.substring(1); console.log(str);   /*     Output: ello */ 
// this will replace the first occurrence of "www." and return "testwww.com" "www.testwww.com".replace("www.", "");  // this will slice the first four characters and return "testwww.com" "www.testwww.com".slice(4);  // this will replace the www. only if it is at the beginning "www.testwww.com".replace(/^(www\.)/,"");
  
==============================
4219 at  Tue Oct 12 2021 13:33:18 GMT+0100 (GMT+01:00)
==============================
