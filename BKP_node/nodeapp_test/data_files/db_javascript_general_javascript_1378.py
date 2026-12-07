==============================
 get input in terminal nodejs  
==============================
const readline = require('readline').createInterface({   input: process.stdin,   output: process.stdout });  readline.question('Who are you?', name => {   console.log(`Hey there ${name}!`);   readline.close(); });
  
==============================
1378 at  Tue Oct 12 2021 13:28:28 GMT+0100 (GMT+01:00)
==============================
