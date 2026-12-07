==============================
 check if letter is uppercase javascript  
==============================
function isUpper(str) {     return !/[a-z]/.test(str) && /[A-Z]/.test(str); }  isUpper("FOO"); //true isUpper("bar"); //false isUpper("123"); //false isUpper("123a"); //false isUpper("123A"); //true isUpper("A123"); //true isUpper(""); //false 
const isUpperCase = (string) => /^[A-Z]*$/.test(string) 
isUpperCase('A') // true isUpperCase('a') // false 
var regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!#\*\?])(?=.{8,})/;
var strings = 'this iS a TeSt 523 Now!'; var i=0; var character=''; while (i <= strings.length){     character = strings.charAt(i);     if (!isNaN(character * 1)){         alert('character is numeric');     }else{         if (character == character.toUpperCase()) {             alert ('upper case true');         }         if (character == character.toLowerCase()){             alert ('lower case true');         }     }     i++; } 
var str = S;    if (str == str.toUpperCase())   {     console.log(" Uppercase");   }   else   {     console.log("Lowercase");   }
  
==============================
691 at  Tue Oct 12 2021 13:27:13 GMT+0100 (GMT+01:00)
==============================
