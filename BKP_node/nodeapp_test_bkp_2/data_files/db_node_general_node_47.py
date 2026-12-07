==============================
 frameworks  nodejs  Nodejs hash with secret key  
==============================
require("crypto").createHmac("sha256", "password")
  .update("If you love node so much why don't you marry it?")
  .digest("hex");
  
==============================
47 at  Thu Oct 14 2021 20:39:48 GMT+0100 (GMT+01:00)
==============================
