==============================
 how to get date time day year in javscript  
==============================
var today = new Date(); var date = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate(); 
// `date` is a Date object const dayOfYear = date => Math.floor((date - new Date(date.getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));  // Example dayOfYear(new Date(2020, 04, 16));      // 137
  
==============================
1679 at  Tue Oct 12 2021 13:28:58 GMT+0100 (GMT+01:00)
==============================
