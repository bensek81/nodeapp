==============================
express  express get url parameters  
==============================
app.get('/path/:name', function(req, res) {
  res.send("tagId is set to " + req.params.name);
});app.get("/users/:id",(req,res)=>{ // https://domain.com/users/817178
  const id = req.params.id ; //  817178
})
app.get("/users?name=anas",(req,res)=> { // https://domain.com/users?name=anas
const name  = req.query.name ; //anas
})        // http://localhost:8080/api/1
app.get('/api/:version', function(req, res) {
    res.send(req.params.version);
});Route path: /users/:userId/books/:bookId
Request URL: http://localhost:3000/users/34/books/8989
req.params: { "userId": "34", "bookId": "8989" }
URL Parameters
These are information that are passed through the URL like so:

http://example.com/api/users?id=4&token=sdfa3&geo=us  
==============================
87 at  Fri Oct 22 2021 12:16:02 GMT+0100 (GMT+01:00)
==============================
