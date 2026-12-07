==============================
express  express octet stream  
==============================
app.get((req, res, next) => {
  res.setHeader('Content-Type', 'application/octet-stream');
  res.sendFile('/file/to/be/downloaded.ext');
  res.status(200);
});  
==============================
122 at  Fri Oct 22 2021 12:16:06 GMT+0100 (GMT+01:00)
==============================
