==============================
 replace regex javascript  
==============================
var str = "JavaScript replace method test"; var res = str.replace("test", "success");   //res = Javscript replace method success
const p = 'Dog dog'; const regex = /Dog/gi; console.log(p.replace(regex, 'ferret')); // expected output: "ferret ferret" 
const search = 'duck' const replaceWith = 'goose';  const result = 'duck duck go'.replaceAll(search, replaceWith);  result; // => 'goose goose go'
let re = /apples/gi;  let str = "Apples are round, and apples are juicy."; let newstr = str.replace(re, "oranges");  console.log(newstr)  output:  "oranges are round, and oranges are juicy."
function name(str,replaceWhat,replaceTo){     replaceWhat = replaceWhat.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');     var re = new RegExp(replaceWhat, 'g');     return str.replace(re,replaceTo); }
str.replace(/abc/g, '');
  
==============================
4265 at  Tue Oct 12 2021 13:33:23 GMT+0100 (GMT+01:00)
==============================
