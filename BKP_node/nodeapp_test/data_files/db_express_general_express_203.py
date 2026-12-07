==============================
express  how to send response in express js  
==============================
(req, res) => res.send('Hello World!')
//Use end() to send an empty response
res.end()
res.status(404).end()// for not found pages
//use either
//res.status(404).send('File not found') === res.sendStatus(404)  
==============================
203 at  Fri Oct 22 2021 12:16:14 GMT+0100 (GMT+01:00)
==============================
