==============================
 how to check if a folder exists in node js  
==============================
const fs = require("fs")  fs.access("./directory-name", function(error) {   if (error) {     console.log("Directory does not exist.")   } else {     console.log("Directory exists.")   } })
  
==============================
1570 at  Tue Oct 12 2021 13:28:47 GMT+0100 (GMT+01:00)
==============================
