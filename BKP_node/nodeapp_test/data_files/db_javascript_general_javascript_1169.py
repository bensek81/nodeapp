==============================
 express static auth  
==============================
app.use(function(req, res, next) {     if (req.user == null && req.path.indexOf('/admin') === 0)     {         res.redirect('/login');     }     next();  }); 
  
==============================
1169 at  Tue Oct 12 2021 13:28:06 GMT+0100 (GMT+01:00)
==============================
