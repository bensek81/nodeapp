==============================
 frameworks  nodejs  node readFileSync json  
==============================
const fs = require('fs');

let rawdata = fs.readFileSync('student.json');
let student = JSON.parse(rawdata);
console.log(student);
  
==============================
632 at  Thu Oct 14 2021 20:41:34 GMT+0100 (GMT+01:00)
==============================
