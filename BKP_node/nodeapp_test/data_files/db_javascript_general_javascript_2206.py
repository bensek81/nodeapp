==============================
 javascript date to string format  
==============================
var options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }; var today  = new Date();  console.log(today.toLocaleDateString("en-US")); // 9/17/2016 console.log(today.toLocaleDateString("en-US", options)); // Saturday, September 17, 2016 console.log(today.toLocaleDateString("hi-IN", options)); // शनिवार, 17 सितंबर 2016
// `date` is a `Date` object const formatYmd = date => date.toISOString().slice(0, 10);  // Example formatYmd(new Date());      // 2020-05-06
// There are two flavours const event = new Date(1993, 6, 28, 14, 39, 7);  // The Old Skool Flava console.log(event.toString()); // expected output: Wed Jul 28 1993 14:39:07 GMT+0200 (CEST) // (note: your timezone may vary)  // The Hipster way ;) console.log(event.toDateString()); // expected output: Wed Jul 28 1993
var options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }; var today  = new Date();  console.log(today.toLocaleDateString("en-US")); // 9/17/2016 console.log(today.toLocaleDateString("en-US", options)); // Saturday, September 17, 2016   // For custom format use  date.toLocaleDateString("en-US", { day: 'numeric' })+ "-"+ date.toLocaleDateString("en-US", { month: 'short' })+ "-" + date.toLocaleDateString("en-US", { year: 'numeric' }) // 16-Nov-2019 
const event = new Date(Date.UTC(2012, 11, 20, 3, 0, 0));  const options = {  year: 'numeric', month: 'short', day: 'numeric' };  console.log(event.toLocaleDateString('de-DE', options)); // expected output: Donnerstag, 20. Dezember 2012  console.log(event.toLocaleDateString('en-US', options)); // US format    // In case you only want the month console.log(event.toLocaleDateString(undefined, { month: 'short'})); console.log(event.toLocaleDateString(undefined, { month: 'long'}));
var options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }; var today  = new Date();  console.log(today.toLocaleDateString("en-US")); // 9/17/2016 console.log(today.toLocaleDateString("en-US", options)); // Saturday, September 17, 2016 console.log(today.toLocaleDateString("hi-IN", options)); 
  
==============================
2206 at  Tue Oct 12 2021 13:29:51 GMT+0100 (GMT+01:00)
==============================
