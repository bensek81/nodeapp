==============================
 javascript add day to date  
==============================
let date = new Date(); // add a day date.setDate(date.getDate() + 1);
function addDays(date, days) {   var result = new Date(date);   result.setDate(result.getDate() + days);   return result; }
var date = new Date(); // add 1 day date.setDate(date.getDate() + 1);
var myCurrentDate=new Date();  var myFutureDate=new Date(myCurrentDate);      myFutureDate.setDate(myFutureDate.getDate()+ 8);//myFutureDate is now 8 days in the future
function addDays(originalDate, days){   cloneDate = new Date(originalDate.valueOf());   cloneDate.setDate(cloneDate.getDate() + days);   return cloneDate; }  let appointment = new Date("February 12, 2021 00:00:00"); let newAppointment = addDays(appointment, 7);  console.log(appointment.getDate()); // 12 console.log(newAppointment.getDate()); // 19
Date.prototype.addDays = function(days) {     var date = new Date(this.valueOf());     date.setDate(date.getDate() + days);     return date; }
  
==============================
2056 at  Tue Oct 12 2021 13:29:36 GMT+0100 (GMT+01:00)
==============================
