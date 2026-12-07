==============================
 frameworks  nodejs  what is the meanof using next in nodejs  
==============================
/*
Some people always write return next() is to ensure that the execution stops after triggering the callback.

If you don't do it, you risk triggering the callback a second time later, which usually has devastating results. 
*/

app.get('/users/:id?', function(req, res, next){
    var id = req.params.id;

    if(!id)
        return next();

    // do something
});

  
==============================
994 at  Thu Oct 14 2021 20:42:33 GMT+0100 (GMT+01:00)
==============================
