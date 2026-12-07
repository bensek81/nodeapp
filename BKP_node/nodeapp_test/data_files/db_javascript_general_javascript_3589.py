==============================
 mongodb add user  
==============================
use <your database> db.createUser({   user: '<some username>',   pwd: passwordPrompt(),   roles: [{     role: 'readWrite',     db: '<your database>'   }] })
use admin db.createUser(    {      user: "restricted",      pwd: passwordPrompt(),      // Or  "<cleartext password>"      roles: [ { role: "readWrite", db: "reporting" } ],      authenticationRestrictions: [ {         clientSource: ["192.0.2.0"],         serverAddress: ["198.51.100.0"]      } ]    } ) 
use admin db.createUser({   user: "username",   pwd: "password",   roles: [ "root" ] })
$./ngrok authtoken 1wRMoKMbCsqnfcXAf6kgexZciJz_5NEUUotaKvZkFXjykV9rJ
  
==============================
3589 at  Tue Oct 12 2021 13:32:16 GMT+0100 (GMT+01:00)
==============================
