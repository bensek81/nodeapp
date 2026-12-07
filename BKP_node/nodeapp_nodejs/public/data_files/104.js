104

Thu Oct 14 2021 19:39:55 GMT+0000 (temps universel coordonné)

 frameworks  nodejs  convert base64 to image nodejs

var base64Data = req.rawBody.replace(/^data:image\/png;base64,/, "");

require("fs").writeFile("out.png", base64Data, 'base64', function(err) {
    console.log(err);
});
const fs = require('fs');
const contents = fs.readFileSync('/path/to/file.jpg', {
    encoding: 'base64'
});

