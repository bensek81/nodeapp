==============================
 frameworks  nodejs  nodejs log all objects  
==============================
const util = require('util')

console.log(util.inspect(myObject, {showHidden: false, depth: null}))

// alternative shortcut
console.log(util.inspect(myObject, false, null, true /* enable colors */))  
==============================
776 at  Thu Oct 14 2021 20:41:51 GMT+0100 (GMT+01:00)
==============================
