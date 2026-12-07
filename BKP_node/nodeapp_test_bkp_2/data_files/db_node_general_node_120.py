==============================
 frameworks  nodejs  create unique transaction ids nodejs  
==============================
const crypto = require("crypto");

const id = crypto.randomBytes(16).toString("hex");

console.log(id); // => f9b327e70bbcf42494ccb28b2d98e00e  
==============================
120 at  Thu Oct 14 2021 20:39:57 GMT+0100 (GMT+01:00)
==============================
