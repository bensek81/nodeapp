==============================
 frameworks  nodejs  implementing node js app on server and runing npm  
==============================
const http = require('http');

const hostname = '127.0.0.1';
const port = 3000;

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  res.end('Hello World');
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});  
==============================
343 at  Thu Oct 14 2021 20:40:38 GMT+0100 (GMT+01:00)
==============================
