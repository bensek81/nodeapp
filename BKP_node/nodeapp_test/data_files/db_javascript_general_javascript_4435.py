==============================
 socket io broadcast to room  
==============================
socket.to(room).broadcast.emit('hi')
io.on('connection', socket => {  socket.on('disconnecting', () => {    const rooms = Object.keys(socket.rooms);    // the rooms array contains at least the socket ID  });  socket.on('disconnect', () => {    // socket.rooms === {}  });});
  
==============================
4435 at  Tue Oct 12 2021 13:33:39 GMT+0100 (GMT+01:00)
==============================
