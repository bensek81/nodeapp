==============================
 node open file  
==============================
// load fs const fs = require("fs"); // read the file const content = fs.readFileSync("./my_file.txt"); // print it console.log(content.toString());
const fs = require("fs");  // __dirname means relative to script. Use "./data.txt" if you want it relative to execution path. fs.readFile(__dirname + "/data.txt", (error, data) => {     if(error) {         throw error;     }     console.log(data.toString()); });
const fs = require('fs');  fs.readFile('my-file.txt', 'utf8', function(err, data) {     if (err) throw err;     console.log(data); });
fs = require('fs') fs.readFile('/etc/hosts', 'utf8', function (err,data) {   if (err) {     return console.log(err);   }   console.log(data); });
  
==============================
3690 at  Tue Oct 12 2021 13:32:26 GMT+0100 (GMT+01:00)
==============================
