==============================
 javascript create text file  
==============================
const fs = require('fs');  fs.writeFile("/tmp/test", "Hey there!", function(err) {     if(err) {         return console.log(err);     }     console.log("The file was saved!"); });   // Or fs.writeFileSync('/tmp/test-sync', 'Hey there!');
  
==============================
2192 at  Tue Oct 12 2021 13:29:50 GMT+0100 (GMT+01:00)
==============================
