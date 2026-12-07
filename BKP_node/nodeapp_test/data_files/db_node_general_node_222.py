==============================
 frameworks  nodejs  how to access node js server from another computer  
==============================
/* 
Change the host so you're not listening on localhost(127.0.0.1)
*/
const port = 3000;
const host = '0.0.0.0';

app.listen(port, host, () => {
  console.log('Listening on port ' + port);
});  
==============================
222 at  Thu Oct 14 2021 20:40:24 GMT+0100 (GMT+01:00)
==============================
