==============================
 frameworks  nodejs  how can node js file be serve  
==============================
var fs = require('fs'),
    http = require('http');

http.createServer(function (req, res) {
  fs.readFile(__dirname + req.url, function (err,data) {
    if (err) {
      res.writeHead(404);
      res.end(JSON.stringify(err));
      return;
    }
    res.writeHead(200);
    res.end(data);
  });
}).listen(8080);  
==============================
217 at  Thu Oct 14 2021 20:40:23 GMT+0100 (GMT+01:00)
==============================
