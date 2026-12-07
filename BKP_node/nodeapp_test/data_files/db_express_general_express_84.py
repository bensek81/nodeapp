==============================
express  express get raw query  
==============================
const url = require('url');
const express = require('express');

const app = express();
app.use((req, res, next) => {
  const query = url.parse(req.url).query;
  // Do something...
});

const port = 3000;
app.listen(port, console.log(`Listening on port ${port}.`));  
==============================
84 at  Fri Oct 22 2021 12:16:02 GMT+0100 (GMT+01:00)
==============================
