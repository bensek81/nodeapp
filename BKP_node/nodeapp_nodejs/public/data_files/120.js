120

Thu Oct 14 2021 19:39:57 GMT+0000 (temps universel coordonné)

 frameworks  nodejs  create unique transaction ids nodejs

const crypto = require("crypto");

const id = crypto.randomBytes(16).toString("hex");

console.log(id); // => f9b327e70bbcf42494ccb28b2d98e00e

