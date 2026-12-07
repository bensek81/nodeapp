==============================
 frameworks  nodejs  how to generate random string in node js  
==============================
var crypto = require("crypto");
var id = crypto.randomBytes(20).toString('hex');

// "bb5dc8842ca31d4603d6aa11448d1654"function getRandomString(length) {
    var randomChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    var result = '';
    for ( var i = 0; i < length; i++ ) {
        result += randomChars.charAt(Math.floor(Math.random() * randomChars.length));
    }
    return result;
}

//usage: getRandomString(20); // pass desired length of random stringconst string_length = 10
[...Array(string_length)].map(i=>(~~(Math.random()*36)).toString(36)).join('')  
==============================
259 at  Thu Oct 14 2021 20:40:28 GMT+0100 (GMT+01:00)
==============================
