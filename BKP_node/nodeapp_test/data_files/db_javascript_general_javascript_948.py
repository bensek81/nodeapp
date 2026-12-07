==============================
 delete first character javascript  
==============================
let str = 'Hello';   str = str.slice(1); console.log(str);   /*     Output: ello */ 
const removeChar = (str) => str.slice(1, -1);
let str = 'Hello';   str = str.substring(1); console.log(str);   /*     Output: ello */ 
// best implementation const removeChar = (str) => str.slice(1, -1);
// First find the substring of the string to replace, then replace the first occurrence of that string with the empty string.  S = S.replace(S.substring(bindex, eindex), "");  //Another way is to convert the string to an array, splice out the unwanted part and convert to string again.  var result = S.split(""); result.splice(bindex, eindex - bindex); S = result.join(""); 
  
==============================
948 at  Tue Oct 12 2021 13:27:41 GMT+0100 (GMT+01:00)
==============================
