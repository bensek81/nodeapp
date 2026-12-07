==============================
 javascript base64 encode string  
==============================
var string = "Hello folks how are you doing today?";  var encodedString = btoa(string); // Base64 encode the String  var decodedString = atob(encodedString); // Base64 decode the String  
const encoded = window.btoa('Alireza Dezfoolian'); // encode a string const decoded = window.atob(encoded); // decode the string 
str = "The quick brown fox jumps over the lazy dog"; b64 = btoa(unescape(encodeURIComponent(str))); str = decodeURIComponent(escape(window.atob(b64)));
var decodedString = atob(encodedString);
var decode = function(input) {         // Replace non-url compatible chars with base64 standard chars         input = input             .replace(/-/g, '+')             .replace(/_/g, '/');          // Pad out with standard base64 required padding characters         var pad = input.length % 4;         if(pad) {           if(pad === 1) {             throw new Error('InvalidLengthError: Input base64url string is the wrong length to determine padding');           }           input += new Array(5-pad).join('=');         }          return input;     } 
  
==============================
2094 at  Tue Oct 12 2021 13:29:40 GMT+0100 (GMT+01:00)
==============================
