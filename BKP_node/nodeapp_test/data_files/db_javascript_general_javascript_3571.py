==============================
 moment check valid date  
==============================
var date = moment("2016-10-19"); var check = date.isValid(); console.log(check);
function check() {   var now = moment();   var hourToCheck = (now.day() !== 0)?17:15;   var dateToCheck = now.hour(hourToCheck).minute(30);      return moment().isAfter(dateToCheck); }  console.log(check())
  
==============================
3571 at  Tue Oct 12 2021 13:32:14 GMT+0100 (GMT+01:00)
==============================
