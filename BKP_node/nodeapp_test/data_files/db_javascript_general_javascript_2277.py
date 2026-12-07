==============================
 javascript folder exists  
==============================
const fs = require('fs');  // directory to check if exists const dir = './uploads';  // check if directory exists fs.access(dir, (err) => {     console.log(`Directory ${err ? 'does not exist' : 'exists'}`); }); 
  
==============================
2277 at  Tue Oct 12 2021 13:30:00 GMT+0100 (GMT+01:00)
==============================
