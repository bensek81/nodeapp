==============================
 express req ip address  
==============================
const ip = req.headers['x-forwarded-for'] || req.connection.remoteAddress; 
  
==============================
1164 at  Tue Oct 12 2021 13:28:06 GMT+0100 (GMT+01:00)
==============================
