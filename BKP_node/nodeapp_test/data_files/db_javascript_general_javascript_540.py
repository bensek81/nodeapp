==============================
 base64 encode node js  
==============================
> console.log(Buffer.from("Hello World").toString('base64')); SGVsbG8gV29ybGQ= > console.log(Buffer.from("SGVsbG8gV29ybGQ=", 'base64').toString('ascii')) Hello World
'use strict';  let data = 'stackabuse.com'; let buff = new Buffer(data); let base64data = buff.toString('base64');  console.log('"' + data + '" converted to Base64 is "' + base64data + '"'); 
  
==============================
540 at  Tue Oct 12 2021 13:26:57 GMT+0100 (GMT+01:00)
==============================
