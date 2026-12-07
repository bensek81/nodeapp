==============================
 console.log object object  
==============================
console.log(JSON.parse(JSON.stringify(obj)));
const language = this.converstaionLanguage; // {"lang":"en"} <- this is JSON  console.log(language); // [object Object] console.log(JSON.stringify(language) // {"lang":"en"}
const util = require('util')  console.log(util.inspect(myObject, {showHidden: false, depth: null}))  // alternative shortcut console.log(util.inspect(myObject, false, null, true /* enable colors */))
require('util').inspect.defaultOptions.depth = null
console.log(Object.getOwnPropertyNames(Math)); //-> ["E", "LN10", "LN2", "LOG2E", "LOG10E", "PI", ...etc ] 
console.log(Object.getOwnPropertyNames(Math).filter(function (p) {     return typeof Math[p] === 'function'; })); //-> ["random", "abs", "acos", "asin", "atan", "ceil", "cos", "exp", ...etc ] 
  
==============================
799 at  Tue Oct 12 2021 13:27:24 GMT+0100 (GMT+01:00)
==============================
