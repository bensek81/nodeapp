1950

Mon Oct 04 2021 19:28:12 GMT+0100 (GMT+01:00)

  code-examples  javascript  socket io with cors  ?

const io = require("socket.io")(httpServer, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});
const io = require("socket.io")(httpServer, {
    cors: {
        origin: "http://localhost:8080",
        methods: ["GET", "POST"]
    }
});
httpServer.listen(3000);

