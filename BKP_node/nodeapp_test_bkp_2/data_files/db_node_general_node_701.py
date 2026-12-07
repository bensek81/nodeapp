==============================
 frameworks  nodejs  nodejs check directory exist or not  
==============================
const fs = require("fs")

fs.access("./directory-name", function(error) {
  if (error) {
    console.log("Directory does not exist.")
  } else {
    console.log("Directory exists.")
  }
})var fs = require('fs');
if (!fs.existsSync(newDest)) fs.mkdirSync(newDest,'0777', true);
  
==============================
701 at  Thu Oct 14 2021 20:41:42 GMT+0100 (GMT+01:00)
==============================
