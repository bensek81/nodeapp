==============================
 javascript  anagram check  
==============================
const areAnagram = (str1, str2) => str1.toLowerCase().split('').sort().join('') === str2.toLowerCase().split('').sort().join('');  // Examples areAnagram('listen', 'silent');         // true areAnagram('they see', 'the eyes');     // true areAnagram('node', 'deno');             // true
function isAnagram(stringA, stringB) {   // Sanitizing   stringA = stringA.toLowerCase().replace(/[\W_]+/g, "");   stringB = stringB.toLowerCase().replace(/[\W_]+/g, "");    // sorting   const stringASorted = stringA.split("").sort().join("");   const stringBSorted = stringB.split("").sort().join("");    return stringASorted === stringBSorted; }
function anagram(name, words) { 	name =  name.toLowerCase().split('').sort().join('').trim();   words = words.join('').toLowerCase().split('').sort().join('');   return name === words; }
  
==============================
2049 at  Tue Oct 12 2021 13:29:36 GMT+0100 (GMT+01:00)
==============================
