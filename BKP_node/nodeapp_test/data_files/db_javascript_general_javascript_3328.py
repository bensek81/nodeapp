==============================
 js reg expression pick uppercase  
==============================
const str = "HERE'S AN UPPERCASE PART of the string"; const upperCaseWords = str.match(/(\b[A-Z][A-Z]+|\b[A-Z]\b)/g); // => [ 'HERE', 'S', 'AN', 'UPPERCASE', 'PART' ] /*\b - start of the word   [A-Z] - Any character between capital A and Z   [A-Z]+ - Any character between capital A and Z,     but for one of more times and without interruption   | - OR   \b - start of the word   [A-Z] - Any character between capital A and Z   \b - end of the word   g - global (run multiple times till string ends,        not just for one instance)*/ 
  
==============================
3328 at  Tue Oct 12 2021 13:31:46 GMT+0100 (GMT+01:00)
==============================
