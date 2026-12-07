==============================
 generate random hash in javascript  
==============================
var crypto = require("crypto"); var id = crypto.randomBytes(20).toString('hex');  // "bb5dc8842ca31d4603d6aa11448d1654"
let r = Math.random().toString(36).substring(7); console.log("random", r);
Math.random().toString(36).substr(2, 5);
  
==============================
1312 at  Tue Oct 12 2021 13:28:21 GMT+0100 (GMT+01:00)
==============================
