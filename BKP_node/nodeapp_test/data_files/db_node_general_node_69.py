==============================
 frameworks  nodejs  atob nodejs  
==============================
// If you need to convert to Base64 you could do so using Buffer:
console.log(Buffer.from('Hello World!').toString('base64'));
// Reverse (assuming the content you're decoding is a utf8 string):
console.log(Buffer.from(b64Encoded, 'base64').toString());Buffer.from('Hello world!', 'binary').toString('base64')(function () {
  "use strict";

  var atob = require('atob');
  var b64 = "SGVsbG8sIFdvcmxkIQ==";
  var bin = atob(b64);

  console.log(bin); // "Hello, World!"
}());
  
==============================
69 at  Thu Oct 14 2021 20:39:51 GMT+0100 (GMT+01:00)
==============================
