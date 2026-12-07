190

Thu Oct 14 2021 19:40:12 GMT+0000 (temps universel coordonné)

 frameworks  nodejs  generate a jwt token secret in node js

const jwt = require('jsonwebtoken');

const jwt_secret = require('crypto').randomBytes(64).toString('hex');

// preferably store and use jwt_secret as an environment variable rather than generating it at runtime
jwt.sign({
    _id: emailExist._id
}, jwt_secret);

