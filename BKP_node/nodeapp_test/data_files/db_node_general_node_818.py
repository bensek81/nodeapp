==============================
 frameworks  nodejs  nodejs sha512 decrypt  
==============================
// generate a hash from string
var crypto = require('crypto'),
    text = 'hello bob',
    key = 'mysecret key'

// create hahs
var hash = crypto.createHmac('sha512', key)
hash.update(text)
var value = hash.digest('hex')

// print result
console.log(value);
  
==============================
818 at  Thu Oct 14 2021 20:41:55 GMT+0100 (GMT+01:00)
==============================
