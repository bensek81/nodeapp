==============================
express  express generator error handling  
==============================
app.use(function (err, req, res, next) {
  console.error(err.stack)
  res.status(500).send('Something broke!')
})
app.get('/', function (req, res) {
  throw new Error('BROKEN') // Express will catch this on its own.
})
  
==============================
75 at  Fri Oct 22 2021 12:16:01 GMT+0100 (GMT+01:00)
==============================
