==============================
 body parser use  
==============================
$ npm install body-parser
var express = require("express"); var app = express(); var bodyParser = require("body-parser"); app.use(bodyParser.urlencoded({extended: true}));
<script> const bodyParser = require("body-parser");  app.use(bodyParser.urlencoded({extended:true}));    app.post("/", function(req, res){   let firstName = req.body.fNAME;    }); </script>  <input type="text" name="fNAME" placeholder="First Name">
var express = require('express') var bodyParser = require('body-parser')  var app = express()  // create application/json parser var jsonParser = bodyParser.json()  // create application/x-www-form-urlencoded parser var urlencodedParser = bodyParser.urlencoded({ extended: false })  // POST /login gets urlencoded bodies app.post('/login', urlencodedParser, function (req, res) {   res.send('welcome, ' + req.body.username) })  // POST /api/users gets JSON bodies app.post('/api/users', jsonParser, function (req, res) {   // create user in req.body })
  
==============================
554 at  Tue Oct 12 2021 13:26:58 GMT+0100 (GMT+01:00)
==============================
