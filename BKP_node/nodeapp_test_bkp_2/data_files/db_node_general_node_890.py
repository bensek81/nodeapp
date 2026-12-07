==============================
 frameworks  nodejs  receiving big response node js  
==============================
const https = require("https");const url = "https://my-json-server.typicode.com/edurekaDemo/noderequest/db";https.get(url, res => {res.setEncoding("utf8");let body = "";res.on("data", data => {body += data;});res.on("end", () => {body = JSON.parse(body);console.log(body);});});  
==============================
890 at  Thu Oct 14 2021 20:42:04 GMT+0100 (GMT+01:00)
==============================
