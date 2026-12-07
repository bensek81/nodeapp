==============================
express  serve static files from express  
==============================
var express = require('express');
var app = express();
var path = require('path');

//app.use(express.static(__dirname)); // Current directory is root
app.use(express.static(path.join(__dirname, 'public'))); //  "public" off of current is root

app.listen(80);
console.log('Listening on port 80');app.use('/', express.static('public'));const path = require('path')
app.use('/static', express.static(path.join(__dirname, 'public')))
  
==============================
257 at  Fri Oct 22 2021 12:16:20 GMT+0100 (GMT+01:00)
==============================
