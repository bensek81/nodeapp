==============================
 javascript delete first character in string  
==============================
let str = 'Hello';   str = str.slice(1); console.log(str);   /*     Output: ello */ 
var string = "abcd"; console.log(string.substring(3)); //"d"
let str = " hello"; str = str.substring(1);
var oldStr ="Hello";  var newStr = oldStr.substring(1); //remove first character "ello"  
// Return a word without the first character function newWord(str) { 	return str.replace(str[0],""); 	// or: return str.slice(1); 	// or: return str.substring(1); }  console.log(newWord("apple"));	// "pple"    console.log(newWord("cherry"));	// "herry"  
let str = 's';  str = (function f(s) { // don't use on large strings   		return s.length<=1?'':f(s.slice(0, -1))+s[s.length-1] 	})(str); // ""
  
==============================
2213 at  Tue Oct 12 2021 13:29:52 GMT+0100 (GMT+01:00)
==============================
