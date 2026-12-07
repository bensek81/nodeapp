==============================
 frameworks  nodejs  post express node js input  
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
857 at  Thu Oct 14 2021 20:42:01 GMT+0100 (GMT+01:00)
==============================
