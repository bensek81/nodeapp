==============================
 frameworks  nodejs  get input in terminal nodejs  
==============================
const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

readline.question('Who are you?', name => {
  console.log(`Hey there ${name}!`);
  readline.close();
});  
==============================
200 at  Thu Oct 14 2021 20:40:20 GMT+0100 (GMT+01:00)
==============================
