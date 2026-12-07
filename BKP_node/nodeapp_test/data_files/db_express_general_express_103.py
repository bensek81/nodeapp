==============================
express  express js limit access based on rate  
==============================
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  max: 100,
  windowMs: 60 * 60 * 1000,
  message: 'too many requests sent by this ip, please try again in an hour !'
});

app.use('<routes>', limiter);  // eg: app.use('/api', limiter);  
==============================
103 at  Fri Oct 22 2021 12:16:04 GMT+0100 (GMT+01:00)
==============================
