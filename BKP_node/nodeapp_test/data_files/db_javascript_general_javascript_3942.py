==============================
 random text generator js  
==============================
var crypto = require("crypto"); var id = crypto.randomBytes(20).toString('hex');  // "bb5dc8842ca31d4603d6aa11448d1654"
function getRandomString(length) {      var randomChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';      var result = '';      for ( var i = 0; i < length; i++ ) {          result += randomChars.charAt(Math.floor(Math.random() * randomChars.length));      }      return result;  }    //usage: getRandomString(20); // pass desired length of random string
function makeid(length) {     var result           = [];     var characters       = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';     var charactersLength = characters.length;     for ( var i = 0; i < length; i++ ) {       result.push(characters.charAt(Math.floor(Math.random() *   charactersLength)));    }    return result.join(''); }  console.log(makeid(5));
function makeid() {   var text = "";   var possible = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";    for (var i = 0; i < 5; i++)     text += possible.charAt(Math.floor(Math.random() * possible.length));    return text; }  console.log(makeid()); 
  
==============================
3942 at  Tue Oct 12 2021 13:32:50 GMT+0100 (GMT+01:00)
==============================
