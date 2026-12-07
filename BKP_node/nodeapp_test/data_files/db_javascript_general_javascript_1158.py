==============================
 express js limit access based on rate  
==============================
const rateLimit = require('express-rate-limit');  const limiter = rateLimit({   max: 100,   windowMs: 60 * 60 * 1000,   message: 'too many requests sent by this ip, please try again in an hour !' });  app.use('<routes>', limiter);  // eg: app.use('/api', limiter);
  
==============================
1158 at  Tue Oct 12 2021 13:28:05 GMT+0100 (GMT+01:00)
==============================
