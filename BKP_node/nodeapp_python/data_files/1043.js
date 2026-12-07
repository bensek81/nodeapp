1043

Mon Oct 04 2021 19:26:00 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript get day of year  ?

// `date` is a Date object const dayOfYear = date => Math.floor((date - new Date(date.getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));  // Example dayOfYear(new Date(2020, 04, 16));      // 137
let dateObj = new Date();
let myDate = (dateObj.getUTCFullYear()) + "/" + (dateObj.getMonth() + 1) + "/" + (dateObj.getUTCDate());

