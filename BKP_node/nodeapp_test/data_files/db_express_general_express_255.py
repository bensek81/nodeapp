==============================
express  serve a file in express  
==============================
const express = require('express')
const app = express()

app.use(express.static(__dirname + '/dist'))

app.get('/', (_, res) => {
    res.sendFile('index.html')
})

app.listen(3000)  
==============================
255 at  Fri Oct 22 2021 12:16:20 GMT+0100 (GMT+01:00)
==============================
