==============================
 passport.initialize() middleware not in use  
==============================
its because you have declared the middleware after you have intialised the routes  in the index file the correct order is app.use(passport.initialize()); app.use(passport.session()); app.use(passport.setAuthenticatedUser);   app.use('/', require('./routes'));
  
==============================
3837 at  Tue Oct 12 2021 13:32:40 GMT+0100 (GMT+01:00)
==============================
