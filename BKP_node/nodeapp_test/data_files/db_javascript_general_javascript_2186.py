==============================
 javascript count occurrences of letter in string  
==============================
function count(str, find) {     return (str.split(find)).length - 1; }  count("Good", "o"); // 2
var temp = "This is a string."; var count = (temp.match(/is/g) || []).length; console.log(count);  Output: 2  Explaination : The g in the regular expression (short for global) says to search the whole string rather than just find the first occurrence. This matches 'is' twice.
console.log(("str1,str2,str3,str4".match(/,/g) || []).length); //logs 3  console.log(("str1,str2,str3,str4".match(new RegExp("str", "g")) || []).length); //logs 4
  
==============================
2186 at  Tue Oct 12 2021 13:29:49 GMT+0100 (GMT+01:00)
==============================
