132

Thu Oct 14 2021 19:39:59 GMT+0000 (temps universel coordonné)

 frameworks  nodejs  data not write in file node js

const fs = require('fs');

fs.readFile('file.txt', 'utf-8', (err, data) => {
    if (err) {
        throw err;
    }
    console.log(data);
});

