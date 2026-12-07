==============================
express  expressjs post endpoint  
==============================
const express = require('express')
const app = express()

// POST method route
app.post('/', function (req, res) {
  // req.body
  res.send('POST request to the homepage')
})  
==============================
174 at  Fri Oct 22 2021 12:16:11 GMT+0100 (GMT+01:00)
==============================
