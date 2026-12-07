==============================
 js code to generate random base64 code  
==============================
function getRandomString(length) {     var randomChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';     var result = '';     for ( var i = 0; i < length; i++ ) {         result += randomChars.charAt(Math.floor(Math.random() * randomChars.length));     }     return result; } var randString = getRandomString(20);//get rand alphanumberic 20 char string var randBase64String = btoa(randString); // Base64 encode the String
var string = "Hello folks how are you doing today?";  var encodedString = btoa(string); // Base64 encode the String  var decodedString = atob(encodedString); // Base64 decode the String  
function getRandomString(length) {      var randomChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';      var result = '';      for ( var i = 0; i < length; i++ ) {          result += randomChars.charAt(Math.floor(Math.random() * randomChars.length));      }      return result;  }    //usage: getRandomString(20); // pass desired length of random string
function makeid() {   var text = "";   var possible = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";    for (var i = 0; i < 5; i++)     text += possible.charAt(Math.floor(Math.random() * possible.length));    return text; }  console.log(makeid()); 
  
==============================
3147 at  Tue Oct 12 2021 13:31:28 GMT+0100 (GMT+01:00)
==============================
