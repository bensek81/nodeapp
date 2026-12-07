==============================
 frameworks  nodejs  promp node js  
==============================
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("What is your name ? ", function saveInput(name) {
  console.log(`His name is ${name}`);
  rl.close();
});

rl.on("close", function saveInput() {
    console.log("\nBYE BYE !!!");
    process.exit(0);
});  
==============================
867 at  Thu Oct 14 2021 20:42:02 GMT+0100 (GMT+01:00)
==============================
