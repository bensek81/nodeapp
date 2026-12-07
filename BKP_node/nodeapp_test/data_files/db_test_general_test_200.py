==============================
 Error: Expected "payload" to be a plain object. at validate  
==============================
const token = jwt.sign(user.toJSON(), config.secret, {   expiresIn: 604800 // 1 week }); 
  
==============================
200 at  Mon Oct 11 2021 12:22:17 GMT+0100 (GMT+01:00)
==============================
