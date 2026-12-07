==============================
 frameworks  nodejs  extract uppercase words nodejs  
==============================
const str = "HERE'S AN UPPERCASE PART of the string";
const upperCaseWords = str.match(/(\b[A-Z][A-Z]+|\b[A-Z]\b)/g);

console.log(upperCaseWords);  
==============================
176 at  Thu Oct 14 2021 20:40:08 GMT+0100 (GMT+01:00)
==============================
