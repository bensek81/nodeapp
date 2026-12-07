==============================
nodejs error ReferenceError: TextEncoder is not defined  
==============================
Solution helped for me:

nano /app/MyProj/node_modules/whatwg-url/dist/encoding.js

and just add new line:

const { TextEncoder, TextDecoder } = require("util");
  
==============================
108 at  Thu Sep 30 2021 13:37:09 GMT+0100 (GMT+01:00)
==============================
