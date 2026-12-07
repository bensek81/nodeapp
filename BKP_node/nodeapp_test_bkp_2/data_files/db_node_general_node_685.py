==============================
 frameworks  nodejs  nodejs api to logged in users count on an application  
==============================
var io = require('socket.io').listen(8080);
var count = 0

io.sockets.on('connection', function(socket) {
    count++;
    io.sockets.emit('message', { count: count });

    socket.on('disconnect', function(){
        count--;
        io.sockets.emit('message', { count: count });
    })
});
  
==============================
685 at  Thu Oct 14 2021 20:41:40 GMT+0100 (GMT+01:00)
==============================
