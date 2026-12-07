200

Thu Oct 14 2021 19:40:20 GMT+0000 (temps universel coordonné)

 frameworks  nodejs  get input in terminal nodejs

const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

readline.question('Who are you?', name => {
    console.log(`Hey there ${name}!`);
    readline.close();
});

