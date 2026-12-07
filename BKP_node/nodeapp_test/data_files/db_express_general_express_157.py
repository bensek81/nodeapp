==============================
express  express static auth  
==============================
app.use(function(req, res, next) {
    if (req.user == null && req.path.indexOf('/admin') === 0)
    {
        res.redirect('/login');
    }
    next(); 
});
  
==============================
157 at  Fri Oct 22 2021 12:16:09 GMT+0100 (GMT+01:00)
==============================
