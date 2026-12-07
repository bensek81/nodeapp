==============================
 get the current date time in javascript in 12 hour format  
==============================
var time = new Date(); console.log(   time.toLocaleString('en-US', { hour: 'numeric', hour12: true }) );  
//this will give you date object remove the outer new Date to have  //it as string const today = new Date(new Date().toLocaleString("en-US", {     day: '2-digit',     month: '2-digit',     year: 'numeric',     hour: '2-digit',     minute: '2-digit',     second: '2-digit',     hour12: true }));
  
==============================
1420 at  Tue Oct 12 2021 13:28:32 GMT+0100 (GMT+01:00)
==============================
