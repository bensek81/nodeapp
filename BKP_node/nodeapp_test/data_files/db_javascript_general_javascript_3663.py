==============================
 node express cors headers  
==============================
var express = require('express') var cors = require('cors') var app = express()  app.use(cors())  app.get('/products/:id', function (req, res, next) {   res.json({msg: 'This is CORS-enabled for all origins!'}) })  app.listen(80, function () {   console.log('CORS-enabled web server listening on port 80') }) 
var express = require('express') var cors = require('cors')  //use this var app = express()  app.use(cors()) //and this  app.get('/user/:id', function (req, res, next) {   res.json({user: 'CORS enabled'}) })  app.listen(5000, function () {   console.log('CORS-enabled web server listening on port 5000') })
app.use(function(req, res, next) {   res.header("Access-Control-Allow-Origin", "YOUR-DOMAIN.TLD"); // update to match the domain you will make the request from   res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");   next(); });
$ npm install cors 
  
==============================
3663 at  Tue Oct 12 2021 13:32:23 GMT+0100 (GMT+01:00)
==============================
