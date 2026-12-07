==============================
 base64 to string and string to base64 javascript decode  
==============================
var string = "Hello folks how are you doing today?";  var encodedString = btoa(string); // Base64 encode the String  var decodedString = atob(encodedString); // Base64 decode the String  
// base64 to string let base64ToString = Buffer.from(obj, "base64").toString(); base64ToString = JSON.parse(base64ToString);  //or let str = 'bmltZXNoZGV1amEuY29t'; let buff = new Buffer(str, 'base64'); let base64ToStringNew = buff.toString('ascii');  // string to base64 let data = 'nimeshdeuja.com'; let buff = new Buffer(data); let stringToBase64 = buff.toString('base64');
// base64 to string let base64ToString = Buffer.from(obj, "base64").toString(); base64ToString = JSON.parse(base64ToString);  //or let str = 'bmltZXNoZGV1amEuY29t'; let buff = new Buffer(str, 'base64'); let base64ToStringNew = buff.toString('ascii');  // string to base64 let data = 'nimeshdeuja.com';  var string = "Hello folks how are you doing today?"; var encodedString = btoa(string); // Base64 encode the String var decodedString = atob(encodedString); // Base64 decode the String
var decodedString = atob(encodedString);
  
==============================
541 at  Tue Oct 12 2021 13:26:57 GMT+0100 (GMT+01:00)
==============================
