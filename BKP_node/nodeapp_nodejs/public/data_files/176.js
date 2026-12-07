176

Thu Oct 14 2021 19:40:08 GMT+0000 (temps universel coordonné)

 frameworks  nodejs  extract uppercase words nodejs

const str = "HERE'S AN UPPERCASE PART of the string";
const upperCaseWords = str.match(/(\b[A-Z][A-Z]+|\b[A-Z]\b)/g);

console.log(upperCaseWords);

