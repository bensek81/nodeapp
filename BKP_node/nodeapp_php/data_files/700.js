700

Mon Oct 04 2021 19:25:15 GMT+0100 (GMT+01:00)

  code-examples  javascript  how to check if a folder exists in node js  ?

const fs = require("fs") fs.access("./directory-name", function(error) {
    if (error) {
        console.log("Directory does not exist.")
    } else {
        console.log("Directory exists.")
    }
})

