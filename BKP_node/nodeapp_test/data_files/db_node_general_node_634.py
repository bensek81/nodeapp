==============================
 frameworks  nodejs  node read file stream  
==============================
const fs = require('fs');
const server = require('http').createServer();

server.on('request', (req, res) => {
  const src = fs.createReadStream('./big.file');
  src.pipe(res);
});

server.listen(8000);  
==============================
634 at  Thu Oct 14 2021 20:41:34 GMT+0100 (GMT+01:00)
==============================
