==============================
express  basic express graphql  
==============================
const express = require("express");
const expressGraphQL = require("express-graphql").graphqlHTTP;

const app = express();

app.use(
  "/graphql",
  expressGraphQL({
    graphiql: true,
  })
);

app.listen(5000, () => console.log("Server run on http://localhost:5000/"));  
==============================
27 at  Fri Oct 22 2021 12:15:55 GMT+0100 (GMT+01:00)
==============================
