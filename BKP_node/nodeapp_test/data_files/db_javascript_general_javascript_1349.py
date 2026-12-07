==============================
 get date javascript format  
==============================
var options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }; var today  = new Date();  console.log(today.toLocaleDateString("en-US")); // 9/17/2016 console.log(today.toLocaleDateString("en-US", options)); // Saturday, September 17, 2016 console.log(today.toLocaleDateString("hi-IN", options)); // शनिवार, 17 सितंबर 2016
let today = new Date() today.toISOString().split('T')[0]
var options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }; var today  = new Date();  console.log(today.toLocaleDateString("en-US")); // 9/17/2016 console.log(today.toLocaleDateString("en-US", options)); // Saturday, September 17, 2016   // For custom format use  date.toLocaleDateString("en-US", { day: 'numeric' })+ "-"+ date.toLocaleDateString("en-US", { month: 'short' })+ "-" + date.toLocaleDateString("en-US", { year: 'numeric' }) // 16-Nov-2019 
const formatDate = date => {   return (     date.getFullYear() + '-' + (date.getMonth() + 1) + '-' + date.getDate()   ); };  console.log(formatDate(new Date()));
const event = new Date(Date.UTC(2012, 11, 20, 3, 0, 0));  const options = {  year: 'numeric', month: 'short', day: 'numeric' };  console.log(event.toLocaleDateString('de-DE', options)); // expected output: Donnerstag, 20. Dezember 2012  console.log(event.toLocaleDateString('en-US', options)); // US format    // In case you only want the month console.log(event.toLocaleDateString(undefined, { month: 'short'})); console.log(event.toLocaleDateString(undefined, { month: 'long'}));
var options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }; var today  = new Date();  console.log(today.toLocaleDateString("en-US")); // 9/17/2016 console.log(today.toLocaleDateString("en-US", options)); // Saturday, September 17, 2016 console.log(today.toLocaleDateString("hi-IN", options)); 
  
==============================
1349 at  Tue Oct 12 2021 13:28:25 GMT+0100 (GMT+01:00)
==============================
