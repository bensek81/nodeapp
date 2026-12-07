==============================
express  manage favicon with express app  
==============================
var express = require('express')
var favicon = require('serve-favicon')
var path = require('path')

var app = express()
app.use(favicon(path.join(__dirname, 'public', 'favicon.ico')))

// Add your routes here, etc.

app.listen(3000)
  
==============================
214 at  Fri Oct 22 2021 12:16:15 GMT+0100 (GMT+01:00)
==============================
