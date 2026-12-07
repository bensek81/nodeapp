==============================
 javascript convert seconds to minutes seconds  
==============================
function convertHMS(value) {     const sec = parseInt(value, 10); // convert value to number if it's string     let hours   = Math.floor(sec / 3600); // get hours     let minutes = Math.floor((sec - (hours * 3600)) / 60); // get minutes     let seconds = sec - (hours * 3600) - (minutes * 60); //  get seconds     // add 0 if value < 10; Example: 2 => 02     if (hours   < 10) {hours   = "0"+hours;}     if (minutes < 10) {minutes = "0"+minutes;}     if (seconds < 10) {seconds = "0"+seconds;}     return hours+':'+minutes+':'+seconds; // Return is HH : MM : SS } 
function secondsToHms(d) {     d = Number(d);     var h = Math.floor(d / 3600);     var m = Math.floor(d % 3600 / 60);     var s = Math.floor(d % 3600 % 60);      var hDisplay = h > 0 ? h + (h == 1 ? " hour, " : " hours, ") : "";     var mDisplay = m > 0 ? m + (m == 1 ? " minute, " : " minutes, ") : "";     var sDisplay = s > 0 ? s + (s == 1 ? " second" : " seconds") : "";     return hDisplay + mDisplay + sDisplay;  }
const millisToMinutesAndSeconds = (millis) => {     var minutes = Math.floor(millis / 60000);     var seconds = ((millis % 60000) / 1000).toFixed(0); 	//ES6 interpolated literals/template literals    	//If seconds is less than 10 put a zero in front.     return `${minutes}:${(seconds < 10 ? "0" : "")}${seconds}`; }     
function str_pad_left(string,pad,length) {     return (new Array(length+1).join(pad)+string).slice(-length); }  var finalTime = str_pad_left(minutes,'0',2)+':'+str_pad_left(seconds,'0',2); 
  
==============================
2176 at  Tue Oct 12 2021 13:29:48 GMT+0100 (GMT+01:00)
==============================
