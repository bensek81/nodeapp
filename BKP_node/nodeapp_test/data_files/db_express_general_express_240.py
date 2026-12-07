==============================
express  parse json express  
==============================
// Update for Express 4.16+
// Starting with release 4.16.0, a new express.json() middleware is available.
var express = require('express');
var app = express();

app.use(express.json());

app.post('/', function(request, response){
  console.log(request.body);      // your JSON
   response.send(request.body);    // echo the result back
});

app.listen(3000);$ npm install body-parser
// parse application/json
app.use(bodyParser.json())
  
==============================
240 at  Fri Oct 22 2021 12:16:18 GMT+0100 (GMT+01:00)
==============================
