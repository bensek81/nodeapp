==============================
 frameworks  nodejs  node console showing object object  
==============================
const util = require('util')

console.log(util.inspect(myObject, {showHidden: false, depth: null}))

// alternative shortcut
console.log(util.inspect(myObject, false, null, true /* enable colors */))  
==============================
424 at  Thu Oct 14 2021 20:40:47 GMT+0100 (GMT+01:00)
==============================
