==============================
 read directory in node js  
==============================
const fs = require('fs')  const dir = '/Users/flavio/folder' const files = fs.readdirSync(dir)  for (const file of files) {   console.log(file) } 
const testFolder = './tests/'; const fs = require('fs');  fs.readdir(testFolder, (err, files) => {   files.forEach(file => {     console.log(file);   }); }); 
 //requiring path and fs modules const path = require('path'); const fs = require('fs'); //joining path of directory  const directoryPath = path.join(__dirname, 'Documents'); //passsing directoryPath and callback function fs.readdir(directoryPath, function (err, files) {     //handling error     if (err) {         return console.log('Unable to scan directory: ' + err);     }      //listing all files using forEach     files.forEach(function (file) {         // Do whatever you want to do with the file         console.log(file);      }); });
const path = require('path')  //...  //inside the `for` loop const stat = fs.lstatSync(path.join(dir, file)) 
  
==============================
4103 at  Tue Oct 12 2021 13:33:06 GMT+0100 (GMT+01:00)
==============================
