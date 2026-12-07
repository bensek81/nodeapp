==============================
 frameworks  nodejs  node load file  
==============================
const fs = require("fs");

// __dirname means relative to script. Use "./data.txt" if you want it relative to execution path.
fs.readFile(__dirname + "/data.txt", (error, data) => {
    if(error) {
        throw error;
    }
    console.log(data.toString());
});  
==============================
605 at  Thu Oct 14 2021 20:41:31 GMT+0100 (GMT+01:00)
==============================
