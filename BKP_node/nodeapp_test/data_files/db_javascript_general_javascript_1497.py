==============================
 hello world expressjs  
==============================
//to run : node filename.js const express = require('express') const app = express() const port = 3000  app.get('/', (req, res) => res.send('Hello World!'))  app.listen(port, () => console.log(`Example app listening at http://localhost:${port}`))  //visit localhost:3000 // assuming you have done 1) npm init 2) npm install express
const express = require('express')const app = express() app.get('/', function (req, res) {  res.send('Hello World')}) app.listen(3000)
  
==============================
1497 at  Tue Oct 12 2021 13:28:40 GMT+0100 (GMT+01:00)
==============================
