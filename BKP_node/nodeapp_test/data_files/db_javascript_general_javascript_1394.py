==============================
 get only last 2 digit of year in javascript  
==============================
var strDate = new Date(); // By default Date empty constructor give you Date.now var shortYear = strDate.getFullYear();  // Add this line var twoDigitYear = shortYear.toString().substr(-2);
  
==============================
1394 at  Tue Oct 12 2021 13:28:30 GMT+0100 (GMT+01:00)
==============================
