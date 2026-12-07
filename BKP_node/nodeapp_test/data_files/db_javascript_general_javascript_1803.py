==============================
 how to remove cors error from node app  
==============================
app.use(function(req, res, next) {     res.setHeader('Access-Control-Allow-Origin', '*');     res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');     res.setHeader('Access-Control-Allow-Headers', 'Content-Type');     res.setHeader('Access-Control-Allow-Credentials', true);     next(); }); 
  
==============================
1803 at  Tue Oct 12 2021 13:29:10 GMT+0100 (GMT+01:00)
==============================
