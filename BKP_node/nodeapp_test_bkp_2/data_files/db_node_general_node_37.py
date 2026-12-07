==============================
 frameworks  nodejs  Node Folder or file exists  
==============================
const { exists } = require("fs");  
var fs = require( 'fs' ),
    path = require( 'path' ),
    expect = require( 'expect' ),

  exists(path.join(__dirname, "\\node_modules\\.bin\\"), (e) => {
    console.log(e ? "\\node_modules\\.bin\\ exists" : "\nInstall missing packages\n");
  });  
==============================
37 at  Thu Oct 14 2021 20:39:46 GMT+0100 (GMT+01:00)
==============================
