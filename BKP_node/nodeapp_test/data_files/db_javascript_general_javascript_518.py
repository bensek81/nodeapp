==============================
 authfunctions express  
==============================
const express = require("express"); const auth = require("@authfunctions/express"); const app = express(); app.use(express.json());  //make "/auth" our url for the router app.use("/auth", auth.AuthRouter);  app.listen(3000);
  
==============================
518 at  Tue Oct 12 2021 13:26:54 GMT+0100 (GMT+01:00)
==============================
