==============================
express  router vs app express  
==============================
var express = require('express'),
    dogs    = require('./routes/dogs'),
    cats    = require('./routes/cats'),
    birds   = require('./routes/birds');

var app = express();

app.use('/dogs',  dogs);
app.use('/cats',  cats);
app.use('/birds', birds);

app.listen(3000);
  
==============================
252 at  Fri Oct 22 2021 12:16:20 GMT+0100 (GMT+01:00)
==============================
