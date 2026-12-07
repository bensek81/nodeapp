==============================
express  set up background process in express app  
==============================
//app.js
var populateDatabase = require("./listen");
setInterval(60 * 1000, populateDatabase);
// rest of app setup/start codefunction populateDatabase() {
  //connect to streaming API
  //populate database
}

module.exports = populateDatabase;  
==============================
259 at  Fri Oct 22 2021 12:16:21 GMT+0100 (GMT+01:00)
==============================
