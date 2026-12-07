==============================
 frameworks  nodejs  node app not visible in browser aws ec2  
==============================
    var express = require('express');
var app = express();

app.listen(3000, ()=>  {
    console.log('listening');
});

app.get('/',(req,res)=>  {
    res.send('hi');
});
  
==============================
408 at  Thu Oct 14 2021 20:40:46 GMT+0100 (GMT+01:00)
==============================
