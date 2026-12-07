==============================
 how to get file name in directory node js  
==============================
const fs = require('fs')  const dir = '/Users/flavio/folder' const files = fs.readdirSync(dir)  for (const file of files) {   console.log(file) } 
const path = require('path')  //...  //inside the `for` loop const stat = fs.lstatSync(path.join(dir, file)) 
  
==============================
1682 at  Tue Oct 12 2021 13:28:58 GMT+0100 (GMT+01:00)
==============================
