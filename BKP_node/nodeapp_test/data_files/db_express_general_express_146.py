==============================
express  express response-time  
==============================
const express = require('express');
const bodyParser = require('body-parser');
const responseTime = require('response-time')
const app = express();
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(responseTime((req, res, time) => {
  console.log(`${req.method} ${req.url} ${time}`);
}))
app.get('/', (req, res) => {
  res.send('foo');
});
app.listen(3000);

// Logs something like:  GET / 0.9935419999999997  
==============================
146 at  Fri Oct 22 2021 12:16:08 GMT+0100 (GMT+01:00)
==============================
