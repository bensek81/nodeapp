==============================
 javascript get date without time  
==============================
function WithoutTime(dateTime) {     var date = new Date(dateTime.getTime());     date.setHours(0, 0, 0, 0);     return date; }
setValue(new Date(new Date().setHours(0,0,0,0))).setNumberFormat('MM/dd/yyyy');
  
==============================
2320 at  Tue Oct 12 2021 13:30:04 GMT+0100 (GMT+01:00)
==============================
