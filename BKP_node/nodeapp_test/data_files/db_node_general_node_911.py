==============================
 frameworks  nodejs  route parameter in node  
==============================
var express = require('express');
var fs  = require('fs');
var app= express();
 app.get('/index/profile/:id',function(req,res){
    //  res.send('profile with id' + req.params.id)

    
    
 });
app.listen(3000,'127.0.0.1');
console.log('lsitng');  
==============================
911 at  Thu Oct 14 2021 20:42:07 GMT+0100 (GMT+01:00)
==============================
