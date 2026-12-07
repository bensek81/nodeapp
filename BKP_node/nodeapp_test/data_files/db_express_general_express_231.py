==============================
express  node js express url parameters  
==============================
app.get('/path/:name', function(req, res) {
  res.send("tagId is set to " + req.params.name);
});app.get('/p/:tagId', function(req, res) {
  res.send("tagId is set to " + req.params.tagId);
});

// GET /p/5
// tagId is set to 5
  
==============================
231 at  Fri Oct 22 2021 12:16:17 GMT+0100 (GMT+01:00)
==============================
