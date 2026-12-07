==============================
express  sample express app  
==============================
//to run : node filename.js
const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => res.send('Hello World!'))

app.listen(port, () => console.log(`Example app listening at http://localhost:${port}`))

//visit localhost:3000
// assuming you have done 1) npm init 2) npm install expressconst express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => res.send('Hello World!'))

app.listen(port, () => console.log(`Example app listening at http://localhost:${port}`))
$ npx express-generator
const express = require('express')const app = express() app.get('/', function (req, res) {  res.send('Hello World')}) app.listen(3000)var express=require('express');
var app=express();

app.get('/',function(req,res){
	res.send("Hello World!");
});

var server=app.listen(3000,function() {});
  
==============================
253 at  Fri Oct 22 2021 12:16:20 GMT+0100 (GMT+01:00)
==============================
