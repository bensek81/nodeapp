==============================
express  express error middleware  
==============================
app.use(function (err, req, res, next) {
  console.error(err.stack)
  res.status(500).send('Something broke!')
})
function errorHandler (err, req, res, next) {
  if (res.headersSent) {
    return next(err)
  }
  res.status(500)
  res.render('error', { error: err })
}
app.get('/', function (req, res) {
  throw new Error('BROKEN') // Express will catch this on its own.
})
  
==============================
69 at  Fri Oct 22 2021 12:16:00 GMT+0100 (GMT+01:00)
==============================
