==============================
 node.js return json  
==============================
server.get('/', (req, res) => {   const user = { name: 'Hero', isLearning: true, level: 'apprentice' };   return res.json(user); })
var http = require('http');  var app = http.createServer(function(req,res){     res.setHeader('Content-Type', 'application/json');     res.end(JSON.stringify({ a: 1 })); }); app.listen(3000);  // > {"a":1}
  
==============================
3654 at  Tue Oct 12 2021 13:32:22 GMT+0100 (GMT+01:00)
==============================
