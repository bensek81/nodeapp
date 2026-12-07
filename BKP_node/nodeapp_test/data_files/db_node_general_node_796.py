==============================
 frameworks  nodejs  nodejs read image as base64  
==============================
var base64Data = req.rawBody.replace(/^data:image\/png;base64,/, "");

require("fs").writeFile("out.png", base64Data, 'base64', function(err) {
  console.log(err);
});var fs = require('fs');

var imageAsBase64 = fs.readFileSync('./your-image.png', 'base64');
const fs = require('fs');
const contents = fs.readFileSync('/path/to/file.jpg', {encoding: 'base64'});
const fs = require('fs').promises;
const contents = await fs.readFile('/path/to/file.jpg', {encoding: 'base64'});
  
==============================
796 at  Thu Oct 14 2021 20:41:53 GMT+0100 (GMT+01:00)
==============================
