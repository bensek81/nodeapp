==============================
express  express js  
==============================
$ npm install express --no-save
npm init -y
npm i express
const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`)
})

const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello World!')
});

app.listen(port, () => {
  console.log(`App listening at http://localhost:${port}`)
});Express is a minimal and flexible Node.js web application framework
that provides a robust set of features for web and mobile
applications.Express.js, or simply Express, is a web application framework for Node.js,
released as free and open-source software under the MIT License.

It is designed for building web applications and APIs.
It has been called the de facto standard server framework for Node.js.  
==============================
97 at  Fri Oct 22 2021 12:16:03 GMT+0100 (GMT+01:00)
==============================
