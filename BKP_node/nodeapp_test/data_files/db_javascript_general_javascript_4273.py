==============================
 require mongoose  
==============================
const mongoose = require('mongoose')
// getting-started.js const mongoose = require('mongoose'); mongoose.connect("mongodb://localhost:27017/name", { useUnifiedTopology: true, useNewUrlParser: true });
const db = mongoose.connection; db.on('error', console.error.bind(console, 'connection error:')); db.once('open', function() {   // we're connected! });
const mongoose = require('mongoose'); mongoose.connect("mongodb://localhost:27017/name", { useUnifiedTopology: true, useNewUrlParser: true });
  
==============================
4273 at  Tue Oct 12 2021 13:33:24 GMT+0100 (GMT+01:00)
==============================
