==============================
 frameworks  nodejs  nodejs check if file is running on server or client  
==============================
const fs = require("fs"); // Or `import fs from "fs";` with ESM
if (fs.existsSync(path)) {
    // Do something
}function is_server() {
   return ! (typeof window != 'undefined' && window.document);
}
  
==============================
704 at  Thu Oct 14 2021 20:41:42 GMT+0100 (GMT+01:00)
==============================
