==============================
 frameworks  nodejs  node js return json  
==============================
server.get('/', (req, res) => {
  const user = { name: 'Hero', isLearning: true, level: 'apprentice' };
  return res.json(user);
})var http = require('http');

var app = http.createServer(function(req,res){
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ a: 1 }));
});
app.listen(3000);

// > {"a":1}  
==============================
571 at  Thu Oct 14 2021 20:41:25 GMT+0100 (GMT+01:00)
==============================
