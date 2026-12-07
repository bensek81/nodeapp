==============================
 frameworks  nodejs  node get all files in folder  
==============================
fs.readdir('./', (err, files) => {
    files.forEach(file => {
    //   console.log(file);
})});//requiring path and fs modules
const path = require('path');
const fs = require('fs');
//joining path of directory 
const directoryPath = path.join(__dirname, 'Documents');
//passsing directoryPath and callback function
fs.readdir(directoryPath, function (err, files) {
    //handling error
    if (err) {
        return console.log('Unable to scan directory: ' + err);
    } 
    //listing all files using forEach
    files.forEach(function (file) {
        // Do whatever you want to do with the file
        console.log(file); 
    });
});const path = require('path');
const fs = require('fs');

fs.readdir(
  path.resolve(__dirname, 'MyFolder'),
  (err, files) => {
    if (err) throw err;
    
    for (let file of files) {
      console.log(file);
    }
  }
);fs.readdir('./', (err, files) => {
        files.forEach(file => {
        //   console.log(file);
        }});  
==============================
461 at  Thu Oct 14 2021 20:40:51 GMT+0100 (GMT+01:00)
==============================
