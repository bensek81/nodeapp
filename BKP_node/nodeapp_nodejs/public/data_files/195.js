195

Thu Oct 14 2021 19:40:15 GMT+0000 (temps universel coordonné)

 frameworks  nodejs  get file name nodejs

const fs = require('fs')

const dir = '/Users/flavio/folder'
const files = fs.readdirSync(dir)

for (const file of files) {
    console.log(file)
}
var path = require('path');
var scriptName = path.basename(__filename);
const path = require('path')

//...

//inside the `for` loop
const stat = fs.lstatSync(path.join(dir, file))

