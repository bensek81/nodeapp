==============================
express  sendfile express syntax  
==============================
var express = require('express');
var app = express();
var path = require('path');

// viewed at http://localhost:8080
app.get('/', function(req, res) {
    res.sendFile(path.join(__dirname + '/index.html'));
});

app.listen(8080);app.get('/', function(req, res){
  res.sendFile('index.html');
}); 
  
==============================
254 at  Fri Oct 22 2021 12:16:20 GMT+0100 (GMT+01:00)
==============================
