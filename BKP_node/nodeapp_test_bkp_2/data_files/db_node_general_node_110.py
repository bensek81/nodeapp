==============================
 frameworks  nodejs  create a web server node js w socket.io  
==============================
var app = require('express')();
var http = require('http').createServer(app);
var io = require('socket.io')(http);

app.get('/', (req, res) => {
  // Ran when a GET request to path '/'
  res.sendFile(__dirname + '/index.html');
});

io.on('connection', (socket) => {
  // Ran when a socket connected
});

http.listen(3000, () => {
  // Ran when server is ready to take requestes
});  
==============================
110 at  Thu Oct 14 2021 20:39:56 GMT+0100 (GMT+01:00)
==============================
