==============================
express  authfunctions express  
==============================
const express = require("express");
const auth = require("@authfunctions/express");
const app = express();
app.use(express.json());

//make "/auth" our url for the router
app.use("/auth", auth.AuthRouter);

app.listen(3000);  
==============================
26 at  Fri Oct 22 2021 12:15:55 GMT+0100 (GMT+01:00)
==============================
