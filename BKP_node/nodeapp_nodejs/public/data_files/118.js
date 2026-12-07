118

Thu Oct 14 2021 19:39:57 GMT+0000 (temps universel coordonné)

 frameworks  nodejs  create path if not exist node js

var fs = require('fs');
var dir = './tmp';

if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir);
}

