125

Tue Oct 12 2021 12:26:13 GMT+0000 (temps universel coordonné)

 How to append to a file in Node?

// Asynchronously: const fs = require('fs');  fs.appendFile('message.txt', 'data to append', function (err) {   if (err) throw err;   console.log('Saved!'); });  // Synchronously: const fs = require('fs');  fs.appendFileSync('message.txt', 'data to append');

