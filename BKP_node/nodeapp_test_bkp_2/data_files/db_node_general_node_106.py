==============================
 frameworks  nodejs  copy directory in nodejs  
==============================
const fse = require('fs-extra');

const srcDir = `path/to/file`;
const destDir = `path/to/destination/directory`;
                              
// To copy a folder or file  
fse.copySync(srcDir, destDir, function (err) {
  if (err) {                 ^
    console.error(err);      |___{ overwrite: true } // add if you want to replace existing folder or file with same name
  } else {
    console.log("success!");
  }
});
copydir.sync(from, to[, options]);  
==============================
106 at  Thu Oct 14 2021 20:39:55 GMT+0100 (GMT+01:00)
==============================
