==============================
 node load string from file  
==============================
var fs = require('fs');  fs.readFile('my-file.txt', 'utf8', function(err, data) {     if (err) throw err;     console.log(data); }); 
  
==============================
3689 at  Tue Oct 12 2021 13:32:26 GMT+0100 (GMT+01:00)
==============================
