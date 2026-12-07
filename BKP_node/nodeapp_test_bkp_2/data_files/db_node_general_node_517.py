==============================
 frameworks  nodejs  node js express session expiration  
==============================
const express = require('express')
const session = require('express-session')

const app = express()
app.use(session({
  'secret': '343ji43j4n3jn4jk3n'
}))
app.use(express.session(
  { secret: "secret", store: new MemoryStore(), expires: new Date(Date.now() + (30 * 86400 * 1000)) 
  }));
$ npm install express-session  
==============================
517 at  Thu Oct 14 2021 20:40:58 GMT+0100 (GMT+01:00)
==============================
