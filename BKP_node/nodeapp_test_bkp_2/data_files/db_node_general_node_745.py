==============================
 frameworks  nodejs  nodejs fs delete non empty directory  
==============================
fs.rmdirSync(dir, { recursive: true });var rimraf = require("rimraf");
rimraf("/some/directory", function () { console.log("done"); });
rimraf.sync("/some/directory");
  
==============================
745 at  Thu Oct 14 2021 20:41:47 GMT+0100 (GMT+01:00)
==============================
