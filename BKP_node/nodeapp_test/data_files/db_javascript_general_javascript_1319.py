==============================
 generate random string in javascript  
==============================
var crypto = require("crypto"); var id = crypto.randomBytes(20).toString('hex');  // "bb5dc8842ca31d4603d6aa11448d1654"
function makeid(length) {     var result           = '';     var characters       = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';     var charactersLength = characters.length;     for ( var i = 0; i < length; i++ ) {       result += characters.charAt(Math.floor(Math.random() *   charactersLength));    }    return result; }  console.log(makeid(5));
function randomString(length) { 		var result           = ''; 		var characters       = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789~!@#$%^&*()_+=-'; 		var charactersLength = characters.length; 		for ( var i = 0; i < length; i++ ) { 		   result += characters.charAt(Math.floor(Math.random() * charactersLength)); 		} 		return result; 	 } randomString(4);
function getRandomString(length) {      var randomChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';      var result = '';      for ( var i = 0; i < length; i++ ) {          result += randomChars.charAt(Math.floor(Math.random() * randomChars.length));      }      return result;  }    //usage: getRandomString(20); // pass desired length of random string
// program to generate random strings  const result = Math.random().toString(36).substring(2,7); console.log(result);
const string_length = 10 [...Array(string_length)].map(i=>(~~(Math.random()*36)).toString(36)).join('')
  
==============================
1319 at  Tue Oct 12 2021 13:28:22 GMT+0100 (GMT+01:00)
==============================
