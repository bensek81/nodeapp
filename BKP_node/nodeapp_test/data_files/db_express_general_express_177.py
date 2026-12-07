==============================
express  expressjs receive url parameter  
==============================
app.get('/path/:name', function(req, res) {
  res.send("tagId is set to " + req.params.name);
});URL Parameters
These are information that are passed through the URL like so:

http://example.com/api/users?id=4&token=sdfa3&geo=us  
==============================
177 at  Fri Oct 22 2021 12:16:11 GMT+0100 (GMT+01:00)
==============================
