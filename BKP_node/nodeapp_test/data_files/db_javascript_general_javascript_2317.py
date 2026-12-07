==============================
 javascript get current time  
==============================
var today = new Date(); var time = today.getHours() + ":" + today.getMinutes() + ":" + today.getSeconds(); 
    new Date().toLocaleString();  >> "09/08/2014, 2:35:56 AM" 
var today = new Date().toLocaleDateString(undefined, {     day: '2-digit',     month: '2-digit',     year: 'numeric',     hour: '2-digit',     minute: '2-digit',     second: '2-digit' }) 
var d = new Date(); var n = d.toLocaleTimeString(); document.getElementById("timer").innnerHTML = n;
var date = new Date(Date.UTC(2012, 11, 20, 3, 0, 0));  // formats below assume the local time zone of the locale; // America/Los_Angeles for the US  // US English uses 12-hour time with AM/PM console.log(date.toLocaleTimeString('en-US')); // "7:00:00 PM"  // British English uses 24-hour time without AM/PM console.log(date.toLocaleTimeString('en-GB')); // "03:00:00"
let today = new Date(); let time = today.getHours() + ":" + today.getMinutes() + ":" + today.getSeconds();
  
==============================
2317 at  Tue Oct 12 2021 13:30:04 GMT+0100 (GMT+01:00)
==============================
