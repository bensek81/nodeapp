==============================
express  express get cookie  
==============================
const cookieParser = require('cookie-parser');
const express = require('express');
const app = express();
app.use(cookieParser());

app.get('/', (req, res) => {
  console.log('Cookies: ', req.cookies);
  console.log('Signed Cookies: ', req.signedCookies);
});

app.listen(3000);  
==============================
79 at  Fri Oct 22 2021 12:16:01 GMT+0100 (GMT+01:00)
==============================
