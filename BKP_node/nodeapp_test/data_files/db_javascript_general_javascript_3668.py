==============================
 node google client api to get user profile with already fetched token  
==============================
var google = require('googleapis').google; var OAuth2 = google.auth.OAuth2; var oauth2Client = new OAuth2(); oauth2Client.setCredentials({access_token: 'ACCESS TOKEN HERE'}); var oauth2 = google.oauth2({   auth: oauth2Client,   version: 'v2' }); oauth2.userinfo.get(   function(err, res) {     if (err) {        console.log(err);     } else {        console.log(res);     } }); 
  
==============================
3668 at  Tue Oct 12 2021 13:32:24 GMT+0100 (GMT+01:00)
==============================
