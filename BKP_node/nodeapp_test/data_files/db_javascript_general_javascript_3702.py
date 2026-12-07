==============================
 nodejs btoa  
==============================
Buffer.from('Hello world!', 'binary').toString('base64')
(function () {   "use strict";    var atob = require('atob');   var b64 = "SGVsbG8sIFdvcmxkIQ==";   var bin = atob(b64);    console.log(bin); // "Hello, World!" }()); 
console.log(Buffer.from('Hello World!').toString('base64')); 
  
==============================
3702 at  Tue Oct 12 2021 13:32:27 GMT+0100 (GMT+01:00)
==============================
