==============================
 frameworks  nodejs  nodejs fs directory exists  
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
746 at  Thu Oct 14 2021 20:41:47 GMT+0100 (GMT+01:00)
==============================
