==============================
 js get number from string  
==============================
"1.23-45/6$7.8,9".replace(/[^0-9]/g,'')  // Response: "123456789"
 thenum = "foo3bar5".match(/\d+/)[0] // "3" 
 // Html: <span id="foo">280ms</span>  var text = $('#foo').text(); var number = parseInt(text, 10); alert(number);  // parseInt('ms120'.replace(/[^0-9\.]/g, ''), 10);
var regex = /\d+/g; var string = "Any string you want!"; var matches = string.match(regex);  // creates array from matches  if (matches){   // There is a digit in the string. } else {   // No Digits found in the string. }
const num = 123; //> type number 123 const str = num.toString(); //> type string "123"
  
==============================
3234 at  Tue Oct 12 2021 13:31:36 GMT+0100 (GMT+01:00)
==============================
