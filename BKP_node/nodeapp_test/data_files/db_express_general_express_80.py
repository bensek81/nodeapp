==============================
express  express get params after ?  
==============================
GET /something?color1=red&color2=blue

app.get('/something', (req, res) => {
    req.query.color1 === 'red'  // true
    req.query.color2 === 'blue' // true
})

req.params refers to items with a ':' in the URL and req.query refers to items associated with the '?app.get('/path/:name', function(req, res) {
  res.send("tagId is set to " + req.params.name);
});  
==============================
80 at  Fri Oct 22 2021 12:16:01 GMT+0100 (GMT+01:00)
==============================
