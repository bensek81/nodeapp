==============================
 frameworks  nodejs  create path if not exist node js  
==============================
var fs = require('fs');
var dir = './tmp';

if (!fs.existsSync(dir)){
    fs.mkdirSync(dir);
}  
==============================
118 at  Thu Oct 14 2021 20:39:57 GMT+0100 (GMT+01:00)
==============================
