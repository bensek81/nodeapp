==============================
 frameworks  nodejs  data not write in file node js  
==============================
const fs = require('fs');

fs.readFile('file.txt', 'utf-8', (err, data) => {
    if(err) {
        throw err;
    }
    console.log(data);
});
  
==============================
132 at  Thu Oct 14 2021 20:39:59 GMT+0100 (GMT+01:00)
==============================
