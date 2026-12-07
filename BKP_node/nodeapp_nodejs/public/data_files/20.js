20

Thu Oct 14 2021 19:39:43 GMT+0000 (temps universel coordonné)

 frameworks  nodejs  File type node js

const FileType = require('file-type');

(async () => {
    console.log(await FileType.fromFile('Unicorn.png'));
    //=> {ext: 'png', mime: 'image/png'}
})();

