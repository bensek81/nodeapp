==============================
 fs renaming files  
==============================
const fs = require("fs")  fs.rename("./testfile.txt", "./newtestfile.txt", (err) => { 	if (err) console.log(err) })
const { join } = require('path'); const { readdirSync, renameSync } = require('fs'); const [dir, search, replace] = process.argv.slice(2); const match = RegExp(search, 'g'); const files = readdirSync(dir);  files   .filter(file => file.match(match))   .forEach(file => {     const filePath = join(dir, file);     const newFilePath = join(dir, file.replace(match, replace));      renameSync(filePath, newFilePath);   });  // Usage // node rename.js path/to/directory 'string-to-search' 'string-to-replace'
  
==============================
1291 at  Tue Oct 12 2021 13:28:19 GMT+0100 (GMT+01:00)
==============================
