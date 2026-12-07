==============================
express  adding session to express  
==============================
app.use(session({
  secret: 'keyboard cat',
  resave: false,
  saveUninitialized: true,
  cookie: { secure: true, maxAge: 60000 }
}))
  
==============================
21 at  Fri Oct 22 2021 12:15:54 GMT+0100 (GMT+01:00)
==============================
