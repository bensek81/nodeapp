==============================
 js date of yesterday  
==============================
var yesterday = new Date((new Date()).valueOf() - 1000*60*60*24); 
var d = new Date(); d.setDate(d.getDate() - 1); 
let today = new Date(); let yesterday = new Date();  yesterday.setDate(today.getDate() - 1);  console.log('Today: ' + today); console.log('Yesterday: ' + yesterday);
  
==============================
3169 at  Tue Oct 12 2021 13:31:30 GMT+0100 (GMT+01:00)
==============================
