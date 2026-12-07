==============================
 Append text into a file nodejs  
==============================
const fs = require('fs');  fs.appendFile('message.txt', 'data to append', function (err) {   if (err) throw err;   console.log('Saved!'); });  If message.txt doesnt exist, It will gonna create that too 
Synchronously  const fs = require('fs');  fs.appendFileSync('message.txt', 'data to append'); 
  
==============================
159 at  Mon Oct 11 2021 12:22:13 GMT+0100 (GMT+01:00)
==============================
