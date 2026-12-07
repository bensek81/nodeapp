==============================
 javascript generate random number based on date  
==============================
var NiceRandomNumber = Date.now() + Math.random(); 
function randomDate(start, end) {     return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime())); }  randomDate(new Date(2012, 0, 1), new Date())
  
==============================
2301 at  Tue Oct 12 2021 13:30:02 GMT+0100 (GMT+01:00)
==============================
