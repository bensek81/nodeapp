==============================
 express get cookie  
==============================
const cookieParser = require('cookie-parser'); const express = require('express'); const app = express(); app.use(cookieParser());  app.get('/', (req, res) => {   console.log('Cookies: ', req.cookies);   console.log('Signed Cookies: ', req.signedCookies); });  app.listen(3000);
  
==============================
1150 at  Tue Oct 12 2021 13:28:04 GMT+0100 (GMT+01:00)
==============================
