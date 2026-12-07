==============================
express  express messages  
==============================
app.use(require('connect-flash')());
app.use(function (req, res, next) {
  res.locals.messages = require('express-messages')(req, res);
  next();
});  
==============================
114 at  Fri Oct 22 2021 12:16:05 GMT+0100 (GMT+01:00)
==============================
