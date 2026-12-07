==============================
express  expressjs create encrypted password  
==============================
// To encrypt passwords use bcrypt

>> npm install bcrypt

const bcrypt = require('bcrypt');

bcrypt.hash('somePassowrd', 12).then(hash => {
    console.log(hash);
});  
==============================
171 at  Fri Oct 22 2021 12:16:11 GMT+0100 (GMT+01:00)
==============================
