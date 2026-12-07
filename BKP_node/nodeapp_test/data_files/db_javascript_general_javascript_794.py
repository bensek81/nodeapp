==============================
 console.dir depth  
==============================
console.dir(myObject, { depth: null });
console.log(JSON.stringify(myObject, null, 4));
const util = require('util')  console.log(util.inspect(myObject, {showHidden: false, depth: null}))  // alternative shortcut console.log(util.inspect(myObject, false, null, true /* enable colors */))
  
==============================
794 at  Tue Oct 12 2021 13:27:24 GMT+0100 (GMT+01:00)
==============================
