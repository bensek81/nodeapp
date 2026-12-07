==============================
 iso date javascript  
==============================
var isoDate = new Date().toISOString()
const event = new Date('05 October 2011 14:48 UTC'); console.log(event.toString()); // expected output: Wed Oct 05 2011 16:48:00 GMT+0200 (CEST) // (note: your timezone may vary)  console.log(event.toISOString()); // expected output: 2011-10-05T14:48:00.000Z 
const myDate = "2012-10-16T11:00:28.556094Z"; const time = new Date(myDate).toLocaleTimeString('en',                  { timeStyle: 'short', hour12: false, timeZone: 'UTC' });  // Output:  "11:00" 
date = new Date('2013-03-10T02:00:00Z'); date.getFullYear()+'-' + (date.getMonth()+1) + '-'+date.getDate();//prints expected format.
date = new Date('2013-08-03T02:00:00Z'); year = date.getFullYear(); month = date.getMonth()+1; dt = date.getDate();  if (dt < 10) {   dt = '0' + dt; } if (month < 10) {   month = '0' + month; }  console.log(year+'-' + month + '-'+dt);
  
==============================
2001 at  Tue Oct 12 2021 13:29:31 GMT+0100 (GMT+01:00)
==============================
