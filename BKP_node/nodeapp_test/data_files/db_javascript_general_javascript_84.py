==============================
 Error: Expected "payload" to be a plain object. at validate  
==============================
const token = jwt.sign(user.toJSON(), config.secret, {   expiresIn: 604800 // 1 week }); 
  
==============================
84 at  Tue Oct 12 2021 13:26:08 GMT+0100 (GMT+01:00)
==============================
