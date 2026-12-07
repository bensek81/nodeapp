225

Mon Oct 04 2021 19:24:22 GMT+0100 (GMT+01:00)

  code-examples  javascript  authfunctions express  ?

const express = require("express");
const auth = require("@authfunctions/express");
const app = express();
app.use(express.json()); //make "/auth" our url for the router app.use("/auth", auth.AuthRouter);  app.listen(3000);

