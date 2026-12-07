==============================
 frameworks  nodejs  node check if running on localhost?  
==============================
var os = require('os');
var database_uri;

if(os.hostname().indexOf("local") > -1)
  // Server running on Localhost
  database_uri = "mongodb://localhost/database";
else
  // Server running on remote server
  database_uri = "mongodb://remotehost/database";

  
==============================
415 at  Thu Oct 14 2021 20:40:46 GMT+0100 (GMT+01:00)
==============================
