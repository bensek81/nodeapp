64

Thu Oct 14 2021 19:39:50 GMT+0000 (temps universel coordonné)

 frameworks  nodejs  allow cross origin node

app.use(function(req, res, next) {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
    next();
});
var express = require('express')
var cors = require('cors')
var app = express()

app.use(cors())

app.get('/products/:id', function(req, res, next) {
    res.json({
        msg: 'This is CORS-enabled for all origins!'
    })
})

app.listen(80, function() {
    console.log('CORS-enabled web server listening on port 80')
})

