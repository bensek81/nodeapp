==============================
express  js express server  
==============================
const http = require('http')
const express = require('express')

const app = express()
const server = http.Server(app)
app.set('port', 8888)
server.listen(8888)

app.get('/', (req, res) => {
  res.json({teste: true})
})
  
==============================
211 at  Fri Oct 22 2021 12:16:15 GMT+0100 (GMT+01:00)
==============================
