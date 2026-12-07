==============================
 javascript base64 encode  
==============================
> console.log(Buffer.from("Hello World").toString('base64')); SGVsbG8gV29ybGQ= > console.log(Buffer.from("SGVsbG8gV29ybGQ=", 'base64').toString('ascii')) Hello World
var string = "Hello folks how are you doing today?";  var encodedString = btoa(string); // Base64 encode the String  var decodedString = atob(encodedString); // Base64 decode the String  
// base64 to string let base64ToString = Buffer.from(obj, "base64").toString(); base64ToString = JSON.parse(base64ToString);  //or let str = 'bmltZXNoZGV1amEuY29t'; let buff = new Buffer(str, 'base64'); let base64ToStringNew = buff.toString('ascii');  // string to base64 let data = 'nimeshdeuja.com'; let buff = new Buffer(data); let stringToBase64 = buff.toString('base64');
// Define the string var string = 'Hello World!';  // Encode the String var encodedString = btoa(string); console.log(encodedString); // Outputs: "SGVsbG8gV29ybGQh"  // Decode the String var decodedString = atob(encodedString); console.log(decodedString); // Outputs: "Hello World!" 
const encoded = window.btoa('Alireza Dezfoolian'); // encode a string const decoded = window.atob(encoded); // decode the string 
str = "The quick brown fox jumps over the lazy dog"; b64 = btoa(unescape(encodeURIComponent(str))); str = decodeURIComponent(escape(window.atob(b64)));
  
==============================
2093 at  Tue Oct 12 2021 13:29:40 GMT+0100 (GMT+01:00)
==============================
