==============================
 frameworks  nodejs  node get current url  
==============================
var fullUrl = req.protocol + '://' + req.get('host') + req.originalUrl;const fullUrl = `${req.protocol}://${req.get("host")}${req.originalUrl}`;const https = require("https"); //First require the module 

const url = https://url.com 
//good practice is to assign the url to a const named url//

app.get("/", function(req, res){
    https.get(url, function(res){
        console.log(res);//if you wish to console log the respone from the server
    });  
==============================
462 at  Thu Oct 14 2021 20:40:51 GMT+0100 (GMT+01:00)
==============================
