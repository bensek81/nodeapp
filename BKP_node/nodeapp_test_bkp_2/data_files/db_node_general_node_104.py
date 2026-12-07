==============================
 frameworks  nodejs  convert base64 to image nodejs  
==============================
var base64Data = req.rawBody.replace(/^data:image\/png;base64,/, "");

require("fs").writeFile("out.png", base64Data, 'base64', function(err) {
  console.log(err);
});const fs = require('fs');
const contents = fs.readFileSync('/path/to/file.jpg', {encoding: 'base64'});
  
==============================
104 at  Thu Oct 14 2021 20:39:55 GMT+0100 (GMT+01:00)
==============================
