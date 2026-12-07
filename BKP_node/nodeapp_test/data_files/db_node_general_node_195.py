==============================
 frameworks  nodejs  get file name nodejs  
==============================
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
  
==============================
195 at  Thu Oct 14 2021 20:40:15 GMT+0100 (GMT+01:00)
==============================
