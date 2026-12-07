==============================
 frameworks  nodejs  how to check if a folder exists in node js  
==============================
const fs = require("fs")

fs.access("./directory-name", function(error) {
  if (error) {
    console.log("Directory does not exist.")
  } else {
    console.log("Directory exists.")
  }
})  
==============================
226 at  Thu Oct 14 2021 20:40:24 GMT+0100 (GMT+01:00)
==============================
