==============================
 nodejs readfile  
==============================
const fs = require('fs')  try {   const data = fs.readFileSync('/Users/joe/test.txt', 'utf8')   console.log(data) } catch (err) {   console.error(err) }
const fs = require('fs');  fs.writeFile("/tmp/test", "Hey there!", function(err) {     if(err) {         return console.log(err);     }     console.log("The file was saved!"); });   // Or fs.writeFileSync('/tmp/test-sync', 'Hey there!');
const fs = require('fs');  fs.readFile('/Users/joe/test.txt', 'utf8' , (err, data) => {   if (err) {     console.error(err);     return   }   console.log(data); });
// macOS, Linux, and Windows fs.readFileSync('<directory>'); // => [Error: EISDIR: illegal operation on a directory, read <directory>]  //  FreeBSD fs.readFileSync('<directory>'); // => <data>
fs.readFile('filename', function read(err, data) {     if (err) {         throw err;     }     var content = data;        console.log(content);       });
  
==============================
3721 at  Tue Oct 12 2021 13:32:29 GMT+0100 (GMT+01:00)
==============================
