==============================
express  express download file  
==============================
app.get((req, res, next) => {
  res.download('/file/to/be/downloaded.ext');
  res.status(200);
});  
==============================
67 at  Fri Oct 22 2021 12:16:00 GMT+0100 (GMT+01:00)
==============================
