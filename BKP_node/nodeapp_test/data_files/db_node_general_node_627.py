==============================
 frameworks  nodejs  node print stdin  
==============================
const process = require("process")
process.stdin.on('data', data => {
    console.log(data.toString())
})
  
==============================
627 at  Thu Oct 14 2021 20:41:33 GMT+0100 (GMT+01:00)
==============================
