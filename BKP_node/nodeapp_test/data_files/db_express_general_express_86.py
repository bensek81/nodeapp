==============================
express  express get slash value  
==============================
app.get('/new/:url(.*)', (req, res) => {
  console.log(req.params.url) // will output 'https://www.google.com'
// --- OR ---
app.get('/new/:url(*)', (req, res) => {
  console.log(req.params.url) // will output 'https://www.google.com'  
==============================
86 at  Fri Oct 22 2021 12:16:02 GMT+0100 (GMT+01:00)
==============================
