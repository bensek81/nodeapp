==============================
 How to append to a file in Node?  
==============================
// Asynchronously: const fs = require('fs');  fs.appendFile('message.txt', 'data to append', function (err) {   if (err) throw err;   console.log('Saved!'); });  // Synchronously: const fs = require('fs');  fs.appendFileSync('message.txt', 'data to append');
  
==============================
241 at  Mon Oct 11 2021 12:22:22 GMT+0100 (GMT+01:00)
==============================
