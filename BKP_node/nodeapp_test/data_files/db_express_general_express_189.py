==============================
express  get url params in express  
==============================
app.get('/path/:name', function(req, res) {
  res.send("tagId is set to " + req.params.name);
});GET /something?color1=red&color2=blue

app.get('/something', (req, res) => {
    req.query.color1 === 'red'  // true
    req.query.color2 === 'blue' // true
})app.get("/users/:id",(req,res)=>{ // https://domain.com/users/817178
  const id = req.params.id ; //  817178
})
app.get("/users?name=anas",(req,res)=> { // https://domain.com/users?name=anas
const name  = req.query.name ; //anas
})        // http://localhost:8080/api/1
app.get('/api/:version', function(req, res) {
    res.send(req.params.version);
});  
==============================
189 at  Fri Oct 22 2021 12:16:13 GMT+0100 (GMT+01:00)
==============================
