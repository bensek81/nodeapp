==============================
 edit json via nodejs  
==============================
//Using edit-json-file for NodeJS, based off the NPM documentation for edit-file-json const editJsonFile = require("edit-json-file"); let file = editJsonFile(`${__dirname}/filename.json`); file.set("name", "value"); file.save(); file = editJsonFile(`${__dirname}/filename.json`, {     autosave: true });
  
==============================
1079 at  Tue Oct 12 2021 13:27:53 GMT+0100 (GMT+01:00)
==============================
