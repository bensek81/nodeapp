==============================
 how to make directory in javascript  
==============================
const fs = require('fs');  // directory path const dir = './views';  // create new directory fs.mkdir(dir, (err) => {     if (err) {         throw err;     }     console.log("Directory is created."); });
  
==============================
1760 at  Tue Oct 12 2021 13:29:06 GMT+0100 (GMT+01:00)
==============================
