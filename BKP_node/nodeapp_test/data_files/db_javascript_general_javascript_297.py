==============================
 Working with BSON in JavaScript  
==============================
/*     This code comes from Vincent Lab     And it has a video version linked here: https://www.youtube.com/watch?v=6pBWBNxzCUk */  // Import dependencies const fs = require("fs"); const BSON = require("bson");  // Serialize a document const data = BSON.serialize({ name: "Bob" }); fs.writeFileSync("data.bson", data); console.log(data);  // Deserialize the resulting Buffer const doc = BSON.deserialize(data); console.log(doc);
  
==============================
297 at  Tue Oct 12 2021 13:26:32 GMT+0100 (GMT+01:00)
==============================
