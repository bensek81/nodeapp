==============================
 frameworks  nodejs  node express start code  
==============================
const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`)
})
  
==============================
447 at  Thu Oct 14 2021 20:40:50 GMT+0100 (GMT+01:00)
==============================
