==============================
 frameworks  nodejs  node js http request get parameters  
==============================
var express = require('express');
var app = express();

app.get('/', function(req, res){
  res.send('id: ' + req.query.id);
});

app.listen(3000);const http = require('http');
const url = require('url');

http.createServer(function (req, res) {
  const queryObject = url.parse(req.url,true).query;
  console.log(queryObject);

  res.writeHead(200, {'Content-Type': 'text/html'});
  res.end('Feel free to add query parameters to the end of the url');
}).listen(8080);  
==============================
538 at  Thu Oct 14 2021 20:41:04 GMT+0100 (GMT+01:00)
==============================
