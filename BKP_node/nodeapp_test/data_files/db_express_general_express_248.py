==============================
express  req.query express  
==============================
for (const key in req.query) {
  console.log(key, req.query[key])
}
const express = require('express')
const app = express()

app.get('/', (req, res) => {
  console.log(req.query)
})

app.listen(8080)
npm install request@2.81.0
  
==============================
248 at  Fri Oct 22 2021 12:16:20 GMT+0100 (GMT+01:00)
==============================
