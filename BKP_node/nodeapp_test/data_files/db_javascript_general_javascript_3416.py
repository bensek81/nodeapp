==============================
 js yesterday date  
==============================
var yesterday = new Date((new Date()).valueOf() - 1000*60*60*24); 
var d = new Date(); d.setDate(d.getDate() - 1); 
let today = new Date(); let yesterday = new Date();  yesterday.setDate(today.getDate() - 1);  console.log('Today: ' + today); console.log('Yesterday: ' + yesterday);
var start = new Date(); start.setHours(0, 0, 0, 0); start = start.getTime();  var end = new Date(); end.setHours(0, 0, 0, 0); end.setDate(end.getDate() + 1); end = end.getTime();
  
==============================
3416 at  Tue Oct 12 2021 13:31:54 GMT+0100 (GMT+01:00)
==============================
