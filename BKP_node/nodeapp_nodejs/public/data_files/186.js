186

Thu Oct 14 2021 19:40:10 GMT+0000 (temps universel coordonné)

 frameworks  nodejs  framework7 node js

var express = require('express'); // express.js 
var app = express();
var path = require('path');


app.use('/app', express.static(__dirname + '/app')); //Run Framework7 app
app.get('/', function(req, res) {

    res.sendFile(path.join(__dirname + '/app/index.html'));

});

var routes = require('./scripts/routes'); //RESTful APIs
routes(app);

app.listen(8080);

console.log('-> Port : 8080');

