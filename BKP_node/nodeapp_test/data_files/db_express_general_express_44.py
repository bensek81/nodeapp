==============================
express  err handling express  
==============================
app.use(function (err, req, res, next) {
  console.error(err.stack)
  res.status(500).send('Something broke!')
})
app.get('/', function (req, res, next) {
  fs.readFile('/file-does-not-exist', function (err, data) {
    if (err) {
      next(err) // Pass errors to Express.
    } else {
      res.send(data)
    }
  })
})
  
==============================
44 at  Fri Oct 22 2021 12:15:57 GMT+0100 (GMT+01:00)
==============================
