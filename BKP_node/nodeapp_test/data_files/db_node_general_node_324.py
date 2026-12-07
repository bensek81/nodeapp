==============================
 frameworks  nodejs  how to use crypto module in nodejs  
==============================
const crypto = require('crypto');

const secret = 'abcdefg';
const hash = crypto.createHmac('sha256', secret)
                   .update('I love cupcakes')
                   .digest('hex');
console.log(hash);
// Prints:
//   c0fa1bc00531bd78ef38c628449c5102aeabd49b5dc3a2a516ea6ea959d6658e
require("crypto").createHmac("sha256", "password")
  .update("If you love node so much why don't you marry it?")
  .digest("hex");
  
==============================
324 at  Thu Oct 14 2021 20:40:36 GMT+0100 (GMT+01:00)
==============================
