==============================
 javascript find the longest word in a string  
==============================
  function findLongestWordLength(str) {     let words = str.split(' ');     let maxLength = 0;        for (let i = 0; i < words.length; i++) {       if (words[i].length > maxLength) {         maxLength = words[i].length;       }     }     return maxLength;   }       findLongestWordLength("The quick brown fox jumped over the lazy dog");  // 6
function findLongestWordLength(str) {   return Math.max(...str.split(' ').map(word => word.length)); }
 function data(str){            var show = str.split(" ");             show.sort(function (a,b){                 return b.length - a.length;              })             return show[0];       }       console.log(data(str = "javascript is my favourite language "));
  
==============================
2273 at  Tue Oct 12 2021 13:29:59 GMT+0100 (GMT+01:00)
==============================
