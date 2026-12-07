1625

Mon Oct 04 2021 19:27:29 GMT+0100 (GMT+01:00)

  code-examples  javascript  node load file  ?

const fs = require("fs"); // __dirname means relative to script. Use "./data.txt" if you want it relative to execution path. fs.readFile(__dirname + "/data.txt", (error, data) => {     if(error) {         throw error;     }     console.log(data.toString()); });

