==============================
express  post express node js input  
==============================
<form method="POST" action="/submit-form">
  <input type="text" name="username" />
  <input type="submit" />
</form>const express = require('express')
const app = express()

app.use(express.urlencoded({
  extended: true
}))
app.post('/submit-form', (req, res) => {
  const username = req.body.username
  //...
  res.end()
})
  
==============================
242 at  Fri Oct 22 2021 12:16:19 GMT+0100 (GMT+01:00)
==============================
