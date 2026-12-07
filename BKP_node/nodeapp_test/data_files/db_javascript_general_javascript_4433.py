==============================
 socket.io npm  
==============================
// npm i socket.io const http = require('http') const express = require('express') const socketio = require('socket.io')  const app = express() const server = http.createServer(app) const io = socketio(server)  const port = process.env.PORT || 3000  server.listen(port, () => {   console.log(`Server is up on port ${port}!`) })
npm i socket.io
// with npm npm install socket.io  // with yarn yarn add socket.io
const express = require("express"); const http = require("http"); const socketIo = require("socket.io"); const port = process.env.PORT || 8001; const index = require("./routes/index"); const app = express(); app.use(index); const server = http.createServer(app); const io = socketIo(server); // < Interesting! const getApiAndEmit = "TODO";
<script src="https://cdn.socket.io/socket.io-3.0.1.min.js"></script>
const express = require('express');const app = express();const http = require('http');const server = http.createServer(app);const { Server } = require("socket.io");const io = new Server(server);app.get('/', (req, res) => {  res.sendFile(__dirname + '/index.html');});io.on('connection', (socket) => {  console.log('a user connected');});server.listen(3000, () => {  console.log('listening on *:3000');});
  
==============================
4433 at  Tue Oct 12 2021 13:33:39 GMT+0100 (GMT+01:00)
==============================
