==============================
 express get request origin  
==============================
app.use((req, res, next) => {   const host = req.get('host');   const origin = req.get('origin'); });
  
==============================
1153 at  Tue Oct 12 2021 13:28:04 GMT+0100 (GMT+01:00)
==============================
