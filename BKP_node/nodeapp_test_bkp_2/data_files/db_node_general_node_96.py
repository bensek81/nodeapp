==============================
 frameworks  nodejs  client.connect is not a function node js mongodb  
==============================
const { MongoClient } = require("mongodb");

const uri = "yourUri...";
const databaseName = "yourDBName";

MongoClient.connect(uri, { useNewUrlParser: true }, (error, client) => {
  if (error) {
    return console.log("Connection failed for some reason");
  }
  console.log("Connection established - All well");
  const db = client.db(databaseName);
});
//Just add this line of code and client.connect and 
//-other dot functions will work

var mongo = require('mongodb').MongoClient;  
==============================
96 at  Thu Oct 14 2021 20:39:54 GMT+0100 (GMT+01:00)
==============================
