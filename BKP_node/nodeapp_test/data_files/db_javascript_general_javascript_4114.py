==============================
 readline in javascript  
==============================
//Node.js readline const readline = require('readline');  const rl = readline.createInterface({   input: process.stdin,   output: process.stdout });  rl.question('What do you think of Node.js? ', (answer) => {   console.log(`Thank you for your valuable feedback: ${answer}`);   rl.close(); });
  
==============================
4114 at  Tue Oct 12 2021 13:33:07 GMT+0100 (GMT+01:00)
==============================
