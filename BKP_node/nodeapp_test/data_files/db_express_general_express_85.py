==============================
express  express get request origin  
==============================
app.use((req, res, next) => {
  const host = req.get('host');
  const origin = req.get('origin');
});  
==============================
85 at  Fri Oct 22 2021 12:16:02 GMT+0100 (GMT+01:00)
==============================
