1633

Mon Oct 04 2021 19:27:30 GMT+0100 (GMT+01:00)

  code-examples  javascript  nodejs fs directory exists  ?

const fs = require("fs") fs.access("./directory-name", function(error) {
    if (error) {
        console.log("Directory does not exist.")
    } else {
        console.log("Directory exists.")
    }
})

