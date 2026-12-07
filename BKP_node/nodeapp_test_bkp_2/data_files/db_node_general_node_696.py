==============================
 frameworks  nodejs  nodejs btoa  
==============================
Buffer.from('Hello world!', 'binary').toString('base64')(function () {
  "use strict";

  var atob = require('atob');
  var b64 = "SGVsbG8sIFdvcmxkIQ==";
  var bin = atob(b64);

  console.log(bin); // "Hello, World!"
}());
console.log(Buffer.from('Hello World!').toString('base64'));
  
==============================
696 at  Thu Oct 14 2021 20:41:41 GMT+0100 (GMT+01:00)
==============================
