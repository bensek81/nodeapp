==============================
 express redirect to url  
==============================
window.location.href = "http://mywebsite.com/home.html";
app.get('/', (req, res) => {   res.redirect('/about'); })
app.get('/', (req, res) => {   res.redirect('/foo/bar'); });
res.redirect('https://google.com')
res.redirect('/foo/bar') res.redirect('http://example.com') res.redirect(301, 'http://example.com') res.redirect('../login') 
const app = require('express')();  // The `res.redirect()` function sends back an HTTP 302 by default. // When an HTTP client receives a response with status 302, it will send // an HTTP request to the URL in the response, in this case `/to` app.get('/from', (req, res) => {   res.redirect('/to'); }); app.get('/to', (req, res) => res.send('Hello, World!')); 
  
==============================
1163 at  Tue Oct 12 2021 13:28:06 GMT+0100 (GMT+01:00)
==============================
