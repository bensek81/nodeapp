47

Thu Oct 14 2021 19:39:48 GMT+0000 (temps universel coordonné)

 frameworks  nodejs  Nodejs hash with secret key

require("crypto").createHmac("sha256", "password")
    .update("If you love node so much why don't you marry it?")
    .digest("hex");

