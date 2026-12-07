==============================
 frameworks  nodejs  edit json via nodejs  
==============================
//Using edit-json-file for NodeJS, based off the NPM documentation for edit-file-json
const editJsonFile = require("edit-json-file");
let file = editJsonFile(`${__dirname}/filename.json`);
file.set("name", "value");
file.save();
file = editJsonFile(`${__dirname}/filename.json`, {
    autosave: true
});  
==============================
162 at  Thu Oct 14 2021 20:40:05 GMT+0100 (GMT+01:00)
==============================
