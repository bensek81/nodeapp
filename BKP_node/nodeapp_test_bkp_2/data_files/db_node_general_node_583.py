==============================
 frameworks  nodejs  node js starter template  
==============================
const http = require("http");
const port = 4040;

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.end("hello worrld");
  } else {
    res.end("404 not found");
  }
});
server.listen(port, function () {
  console.log(`http://localhost:${port}`);
});
  
==============================
583 at  Thu Oct 14 2021 20:41:28 GMT+0100 (GMT+01:00)
==============================
