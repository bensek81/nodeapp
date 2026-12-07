==============================
 node print stdin  
==============================
const process = require("process") process.stdin.on('data', data => {     console.log(data.toString()) }) 
  
==============================
3692 at  Tue Oct 12 2021 13:32:26 GMT+0100 (GMT+01:00)
==============================
