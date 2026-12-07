==============================
 generate random character in javascript  
==============================
var characters = 'abcdefghijklmnopqrstuvwxyz0123456789'; var result = "" var chaactersLength = characters.length;  for ( var i = 0; i < 5 ; i++ ) {     result += characters.charAt(Math.floor(Math.random() * chaactersLength)); }  console.log(result)
var crypto = require("crypto"); var id = crypto.randomBytes(20).toString('hex');  // "bb5dc8842ca31d4603d6aa11448d1654"
function getRandomString(length) {      var randomChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';      var result = '';      for ( var i = 0; i < length; i++ ) {          result += randomChars.charAt(Math.floor(Math.random() * randomChars.length));      }      return result;  }    //usage: getRandomString(20); // pass desired length of random string
  
==============================
1311 at  Tue Oct 12 2021 13:28:21 GMT+0100 (GMT+01:00)
==============================
