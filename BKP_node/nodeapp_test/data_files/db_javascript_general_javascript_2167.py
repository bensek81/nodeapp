==============================
 javascript convert date to yyyy-mm-dd  
==============================
var today = new Date(); var dd = String(today.getDate()).padStart(2, '0'); var mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0! var yyyy = today.getFullYear();  today = mm + '/' + dd + '/' + yyyy; document.write(today);
// `date` is a `Date` object const formatYmd = date => date.toISOString().slice(0, 10);  // Example formatYmd(new Date());      // 2020-05-06
yourDate.toISOString().split('T')[0]
function pad2(n) {   return (n < 10 ? '0' : '') + n; }  var date = new Date(); var month = pad2(date.getMonth()+1);//months (0-11) var day = pad2(date.getDate());//day (1-31) var year= date.getFullYear();  var formattedDate =  day+"-"+month+"-"+year; alert(formattedDate); //28-02-2021
date.value.split("-").reverse().join("-");      //"2021-01-17" --> 17-01-2021
var yourdate = date.split("/").reverse().join("-");
  
==============================
2167 at  Tue Oct 12 2021 13:29:47 GMT+0100 (GMT+01:00)
==============================
