==============================
 access-control-allow-origin  
==============================
app.use(function(req, res, next) {   res.header("Access-Control-Allow-Origin", "*");   res.header("Access-Control-Allow-Headers", "X-Requested-With");   next();   }); 
  
==============================
315 at  Tue Oct 12 2021 13:26:34 GMT+0100 (GMT+01:00)
==============================
