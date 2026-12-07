==============================
 check if path is folder js  
==============================
var fs = require('fs'); var stats = fs.statSync("c:\\dog.jpg"); console.log('is file ? ' + stats.isFile()); var stats = fs.statSync("c:\\demo"); console.log('is directory ? ' + stats.isDirectory());
  
==============================
697 at  Tue Oct 12 2021 13:27:14 GMT+0100 (GMT+01:00)
==============================
