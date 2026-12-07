==============================
 socket io with cors  
==============================
const io = require("socket.io")(httpServer,    {    cors: {         origin: "*",         methods: ["GET", "POST"]     }});
const io = require("socket.io")(httpServer, {  cors: {    origin: "http://localhost:8080",    methods: ["GET", "POST"]  }});httpServer.listen(3000);
  
==============================
4437 at  Tue Oct 12 2021 13:33:40 GMT+0100 (GMT+01:00)
==============================
