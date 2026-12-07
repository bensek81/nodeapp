==============================
 javascript get day of year  
==============================
// `date` is a Date object const dayOfYear = date => Math.floor((date - new Date(date.getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));  // Example dayOfYear(new Date(2020, 04, 16));      // 137
let dateObj = new Date();  let myDate = (dateObj.getUTCFullYear()) + "/" + (dateObj.getMonth() + 1)+ "/" + (dateObj.getUTCDate());
  
==============================
2321 at  Tue Oct 12 2021 13:30:04 GMT+0100 (GMT+01:00)
==============================
