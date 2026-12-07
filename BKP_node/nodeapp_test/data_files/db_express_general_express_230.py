==============================
express  node js express session expiration  
==============================
const express = require('express')
const session = require('express-session')

const app = express()
app.use(session({
  'secret': '343ji43j4n3jn4jk3n'
}))
$ npm install express-sessionapp.use(express.session(
  { secret: "secret", store: new MemoryStore(), expires: new Date(Date.now() + (30 * 86400 * 1000)) 
  }));
  
==============================
230 at  Fri Oct 22 2021 12:16:17 GMT+0100 (GMT+01:00)
==============================
