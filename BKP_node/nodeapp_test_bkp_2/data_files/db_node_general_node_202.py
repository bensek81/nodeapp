==============================
 frameworks  nodejs  get lines as list from file node js  
==============================
const fs = require('fs');

fs.readFile('file.txt', function(err, data) {
    if(err) throw err;

    const arr = data.toString().replace(/\r\n/g,'\n').split('\n');

    for(let i of arr) {
        console.log(i);
    }
});
  
==============================
202 at  Thu Oct 14 2021 20:40:20 GMT+0100 (GMT+01:00)
==============================
