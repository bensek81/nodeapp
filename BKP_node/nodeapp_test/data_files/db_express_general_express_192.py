==============================
express  how can i use sessions in express js  
==============================
const express = require('express')
const session = require('express-session')

const app = express()
app.use(session({
  'secret': '343ji43j4n3jn4jk3n'
}))
  
==============================
192 at  Fri Oct 22 2021 12:16:13 GMT+0100 (GMT+01:00)
==============================
