==============================
 frameworks  nodejs  node express server static files  
==============================
var express = require('express');
var app = express();
var path = require('path');

//app.use(express.static(__dirname)); // Current directory is root
app.use(express.static(path.join(__dirname, 'public'))); //  "public" off of current is root

app.listen(80);
console.log('Listening on port 80');  
==============================
445 at  Thu Oct 14 2021 20:40:50 GMT+0100 (GMT+01:00)
==============================
