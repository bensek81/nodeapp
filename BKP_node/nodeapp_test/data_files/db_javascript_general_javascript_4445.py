==============================
 sort date according to months in javascript  
==============================
var allMonths = ['Jan','Feb','Mar', 'Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];  var month = [ "Apr","May","Jun","Oct","Nov","Dec","Jul","Aug","Sep"];  month.sort(function(a,b){     return allMonths.indexOf(a) - allMonths.indexOf(b); });  // returns  ["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] 
  
==============================
4445 at  Tue Oct 12 2021 13:33:40 GMT+0100 (GMT+01:00)
==============================
