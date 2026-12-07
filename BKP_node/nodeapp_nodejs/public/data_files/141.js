141

Thu Oct 14 2021 19:40:01 GMT+0000 (temps universel coordonné)

 frameworks  nodejs  delete dir nodejs

fs.rmdirSync(dir, {
    recursive: true
});
fs.unlink('./node/myText.txt', function() {
    fs.rmdir('node');
});

