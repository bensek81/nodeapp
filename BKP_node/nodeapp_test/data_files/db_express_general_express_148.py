==============================
express  express router add middleware  
==============================
router.get('/route', middleware1, middleware2, ..., middlewareX)
var app = require("express")();

//This is the middleware function which will be called before any routes get hit which are defined after this point, i.e. in your index.js
app.use(function (req, res, next) {

  var authorised = false;
  //Here you would check for the user being authenticated

  //Unsure how you're actually checking this, so some psuedo code below
  if (authorised) {
    //Stop the user progressing any further
    return res.status(403).send("Unauthorised!");
  }
  else {
    //Carry on with the request chain
    next();
  }
});

//Define/include your controllers
  
==============================
148 at  Fri Oct 22 2021 12:16:08 GMT+0100 (GMT+01:00)
==============================
