==============================
 frameworks  nodejs  socket.io client send data node js server  
==============================
var socket = io.connect('http://localhost');
socket.emit('my other event', { my: 'data' });
//server side
io.sockets.on('connection', function (socket) {
  socket.on('my other event', function (data) {
    console.log(data);
  });
});
//sending data from the user via a socket.io
socket.on("test", function (data) {
    data.forEach(obj => {
        console.log("Yer : " + obj.yer + ", Lat : " + obj.lat + ", Long : " + obj.lng);
    })
});<script src="/socket.io/socket.io.js"></script>
<script>
  const socket = io();
</script>  
==============================
952 at  Thu Oct 14 2021 20:42:15 GMT+0100 (GMT+01:00)
==============================
