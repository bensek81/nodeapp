==============================
 nodejs fs directory exists  
==============================
const fs = require("fs")  fs.access("./directory-name", function(error) {   if (error) {     console.log("Directory does not exist.")   } else {     console.log("Directory exists.")   } })
  
==============================
3713 at  Tue Oct 12 2021 13:32:28 GMT+0100 (GMT+01:00)
==============================
