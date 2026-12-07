==============================
 javascript format date yyyy-mm-dd  
==============================
var today = new Date(); var dd = String(today.getDate()).padStart(2, '0'); var mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0! var yyyy = today.getFullYear();  today = mm + '/' + dd + '/' + yyyy; document.write(today);
// yyyy-mm-dd new Date().toISOString().slice(0, 10)
let today = new Date() today.toISOString().split('T')[0]
// `date` is a `Date` object const formatYmd = date => date.toISOString().slice(0, 10);  // Example formatYmd(new Date());      // 2020-05-06
yourDate.toISOString().split('T')[0]
var todayDate = new Date().toISOString() console.log(todayDate);
  
==============================
2290 at  Tue Oct 12 2021 13:30:01 GMT+0100 (GMT+01:00)
==============================
