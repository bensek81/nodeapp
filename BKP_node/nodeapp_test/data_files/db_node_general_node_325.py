==============================
 frameworks  nodejs  how to use crypto module in nodejs (HMAC)  
==============================
require("crypto").createHmac("sha256", "password")
  .update("If you love node so much why don't you marry it?")
  .digest("hex");
  
==============================
325 at  Thu Oct 14 2021 20:40:36 GMT+0100 (GMT+01:00)
==============================
