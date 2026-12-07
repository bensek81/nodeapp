==============================
 nodejs check directory exist or not  
==============================
const fs = require("fs")  fs.access("./directory-name", function(error) {   if (error) {     console.log("Directory does not exist.")   } else {     console.log("Directory exists.")   } })
var fs = require('fs'); if (!fs.existsSync(newDest)) fs.mkdirSync(newDest,'0777', true); 
  
==============================
3705 at  Tue Oct 12 2021 13:32:27 GMT+0100 (GMT+01:00)
==============================
