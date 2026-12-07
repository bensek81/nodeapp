==============================
 count occurrences of character in string javascript  
==============================
function count(str, find) {     return (str.split(find)).length - 1; }  count("Good", "o"); // 2
var temp = "This is a string."; var count = (temp.match(/is/g) || []).length; console.log(count);  Output: 2  Explaination : The g in the regular expression (short for global) says to search the whole string rather than just find the first occurrence. This matches 'is' twice.
function countOccurences(string, word) {     return string.split(word).length - 1;  }  var text="We went down to the stall, then down to the river.";   var count=countOccurences(text,"down"); // 2
function count (string) {     var count = {};   string.split('').forEach(function(s) {      count[s] ? count[s]++ : count[s] = 1;   });   return count; }
 const recorrences = ['a', 'b', 'c', 'a', 'b','a']                 .map(i => !!~i.indexOf('a'))                 .filter(i => i)                 .length; console.log(`recorrences ${recorrences}`)  //recorrences 3
  
==============================
847 at  Tue Oct 12 2021 13:27:30 GMT+0100 (GMT+01:00)
==============================
