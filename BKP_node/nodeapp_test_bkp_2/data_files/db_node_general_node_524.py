==============================
 frameworks  nodejs  node js file.download  
==============================
const http = require('http'); // or 'https' for https:// URLs
const fs = require('fs');

const file = fs.createWriteStream("file.jpg");
const request = http.get("http://i3.ytimg.com/vi/J---aiyznGQ/mqdefault.jpg", function(response) {
  response.pipe(file);
});  
==============================
524 at  Thu Oct 14 2021 20:40:59 GMT+0100 (GMT+01:00)
==============================
