623

Mon Oct 04 2021 19:25:07 GMT+0100 (GMT+01:00)

  code-examples  javascript  get only last 2 digit of year in javascript  ?

var strDate = new Date(); // By default Date empty constructor give you Date.now var shortYear = strDate.getFullYear();  // Add this line var twoDigitYear = shortYear.toString().substr(-2);

