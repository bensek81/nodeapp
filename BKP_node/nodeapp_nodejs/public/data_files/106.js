106

Thu Oct 14 2021 19:39:55 GMT+0000 (temps universel coordonné)

 frameworks  nodejs  copy directory in nodejs

const fse = require('fs-extra');

const srcDir = `path/to/file`;
const destDir = `path/to/destination/directory`;

// To copy a folder or file  
fse.copySync(srcDir, destDir, function(err) {
    if (err) {
        ^
        console.error(err); | ___ {
            overwrite: true
        } // add if you want to replace existing folder or file with same name
    } else {
        console.log("success!");
    }
});
copydir.sync(from, to[, options]);

