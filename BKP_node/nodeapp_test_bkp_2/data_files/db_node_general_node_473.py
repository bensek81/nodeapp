==============================
 frameworks  nodejs  node https  
==============================
const https = require('https');

https.get('https://encrypted.google.com/', (res) => {
  console.log('statusCode:', res.statusCode);
  console.log('headers:', res.headers);

  res.on('data', (d) => {
    process.stdout.write(d);
  });

}).on('error', (e) => {
  console.error(e);
});  
==============================
473 at  Thu Oct 14 2021 20:40:53 GMT+0100 (GMT+01:00)
==============================
