==============================
 convert milliseconds to seconds JS  
==============================
function millisToMinutesAndSeconds(millis) {   var minutes = Math.floor(millis / 60000);   var seconds = ((millis % 60000) / 1000).toFixed(0);   return minutes + ":" + (seconds < 10 ? '0' : '') + seconds; }  millisToMinutesAndSeconds(298999); // "4:59" millisToMinutesAndSeconds(60999);  // "1:01" 
const millisToMinutesAndSeconds = (millis) => {     var minutes = Math.floor(millis / 60000);     var seconds = ((millis % 60000) / 1000).toFixed(0); 	//ES6 interpolated literals/template literals    	//If seconds is less than 10 put a zero in front.     return `${minutes}:${(seconds < 10 ? "0" : "")}${seconds}`; }     
function msToTime(s) {    // Pad to 2 or 3 digits, default is 2   function pad(n, z) {     z = z || 2;     return ('00' + n).slice(-z);   }    var ms = s % 1000;   s = (s - ms) / 1000;   var secs = s % 60;   s = (s - secs) / 60;   var mins = s % 60;   var hrs = (s - mins) / 60;    return pad(hrs) + ':' + pad(mins) + ':' + pad(secs) + '.' + pad(ms, 3); }  console.log(msToTime(55018))
  
==============================
824 at  Tue Oct 12 2021 13:27:27 GMT+0100 (GMT+01:00)
==============================
