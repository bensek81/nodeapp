487

Mon Oct 04 2021 19:24:52 GMT+0100 (GMT+01:00)

  code-examples  javascript  edit json via nodejs  ?

//Using edit-json-file for NodeJS, based off the NPM documentation for edit-file-json const editJsonFile = require("edit-json-file"); let file = editJsonFile(`${__dirname}/filename.json`); file.set("name", "value"); file.save(); file = editJsonFile(`${__dirname}/filename.json`, {     autosave: true });

