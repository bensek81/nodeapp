==============================
 frameworks  nodejs  node js express url parameters  
==============================
app.get('/path/:name', function(req, res) {
  res.send("tagId is set to " + req.params.name);
});app.get('/p/:tagId', function(req, res) {
  res.send("tagId is set to " + req.params.tagId);
});

// GET /p/5
// tagId is set to 5
// http://localhost:8080/api/1
app.get('/api/:version', function(req, res) {
    res.send(req.params.version);
});URL Parameters
These are information that are passed through the URL like so:

http://example.com/api/users?id=4&token=sdfa3&geo=usapp.get('/',function(req,res)
{
    res.send("Route path at base address");
});  
==============================
518 at  Thu Oct 14 2021 20:40:58 GMT+0100 (GMT+01:00)
==============================
