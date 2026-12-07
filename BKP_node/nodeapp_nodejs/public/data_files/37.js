37

Thu Oct 14 2021 19:39:46 GMT+0000 (temps universel coordonné)

 frameworks  nodejs  Node Folder or file exists

const {
    exists
} = require("fs");
var fs = require('fs'),
    path = require('path'),
    expect = require('expect'),

    exists(path.join(__dirname, "\\node_modules\\.bin\\"), (e) => {
        console.log(e ? "\\node_modules\\.bin\\ exists" : "\nInstall missing packages\n");
    });

