==============================
express  using multiple http verbs on express path request  
==============================
app.route('/book')
  .get(function (req, res) {
    res.send('Get a random book')
  })
  .post(function (req, res) {
    res.send('Add a book')
  })
  .put(function (req, res) {
    res.send('Update the book')
  })
  
==============================
273 at  Fri Oct 22 2021 12:16:22 GMT+0100 (GMT+01:00)
==============================
