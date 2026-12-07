==============================
 get lines as list from file node js  
==============================
const fs = require('fs');  fs.readFile('file.txt', function(err, data) {     if(err) throw err;      const arr = data.toString().replace(/\r\n/g,'\n').split('\n');      for(let i of arr) {         console.log(i);     } }); 
  
==============================
1388 at  Tue Oct 12 2021 13:28:29 GMT+0100 (GMT+01:00)
==============================
