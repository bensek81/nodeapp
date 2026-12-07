==============================
 node load file  
==============================
const fs = require("fs");  // __dirname means relative to script. Use "./data.txt" if you want it relative to execution path. fs.readFile(__dirname + "/data.txt", (error, data) => {     if(error) {         throw error;     }     console.log(data.toString()); });
  
==============================
3688 at  Tue Oct 12 2021 13:32:25 GMT+0100 (GMT+01:00)
==============================
