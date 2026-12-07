==============================
express  generate express js project  
==============================
npm i express -g

express --view=pug myapp$ npx express-generator
var express=require('express');
var app=express();

app.get('/',function(req,res){
	res.send("Hello World!");
});

var server=app.listen(3000,function() {});
  
==============================
185 at  Fri Oct 22 2021 12:16:12 GMT+0100 (GMT+01:00)
==============================
