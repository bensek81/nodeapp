==============================
 input in node js  
==============================
const readline = require('readline').createInterface({   input: process.stdin,   output: process.stdout });   readline.question('who are you: ', name => { 	console.log(`hello, hi there ${name}`); 	readline.close(); })
const readline = require("readline");  const rl = readline.createInterface({     input: process.stdin,     output: process.stdout });  rl.question("What is your name ? ", function saveInput(name) {   console.log(`His name is ${name}`);   rl.close(); });  rl.on("close", function saveInput() {     console.log("\nBYE BYE !!!");     process.exit(0); });
const readline = require("readline"); const rl = readline.createInterface({     input: process.stdin,     output: process.stdout });  rl.question("What is your name ? ", function(name) {     rl.question("Where do you live ? ", function(country) {         console.log(`${name}, is a citizen of ${country}`);         rl.close();     }); });  rl.on("close", function() {     console.log("\nBYE BYE !!!");     process.exit(0); });
const readline = require('readline').createInterface({  input: process.stdin,  output: process.stdout}); readline.question('Who are you?', name => {  console.log(`Hey there ${name}!`);  readline.close();});
  
==============================
1953 at  Tue Oct 12 2021 13:29:26 GMT+0100 (GMT+01:00)
==============================
