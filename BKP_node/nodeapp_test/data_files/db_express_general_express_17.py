==============================
express  accept Post with no midleWare express  
==============================
const express=require('express');
const app=express();
//accept Post with no midleWare express
app.post("/register/",function(req,res){
    var bodyStr = '';
    req.on("data",function(chunk){
        bodyStr += chunk.toString();
    });
    req.on("end",function(){
        res.send(bodyStr);
    });

});  
==============================
17 at  Fri Oct 22 2021 12:15:54 GMT+0100 (GMT+01:00)
==============================
