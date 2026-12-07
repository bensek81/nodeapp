1720

Mon Oct 04 2021 19:27:41 GMT+0100 (GMT+01:00)

  code-examples  javascript  promp node js  ?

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
            console.log("
                    BYE BYE!!!");     process.exit(0); });

