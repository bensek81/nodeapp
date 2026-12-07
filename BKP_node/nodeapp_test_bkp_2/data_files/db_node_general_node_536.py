==============================
 frameworks  nodejs  node js how to basic auth to specific urk  
==============================
var request = require('request')
var username = 'fooUsername'
var password = 'fooPassword'
var options = {
  url: 'http://localhost:1234/api/res/xyz',
  auth: {
    user: username,
    password: password
  }
}

request(options, function (err, res, body) {
  if (err) {
    console.dir(err)
    return
  }
  console.dir('headers', res.headers)
  console.dir('status code', res.statusCode)
  console.dir(body)
})  
==============================
536 at  Thu Oct 14 2021 20:41:03 GMT+0100 (GMT+01:00)
==============================
