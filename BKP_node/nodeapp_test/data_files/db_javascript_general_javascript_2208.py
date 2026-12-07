==============================
 javascript date today dd mm yyyy  
==============================
var today = new Date(); var dd = String(today.getDate()).padStart(2, '0'); var mm = String(today.getMonth() + 1).padStart(2, '0'); //January is 0! var yyyy = today.getFullYear();  today = mm + '/' + dd + '/' + yyyy; document.write(today);
// yyyy-mm-dd new Date().toISOString().slice(0, 10)
var dateString  = "20120515"; var year        = dateString.substring(0,4); var month       = dateString.substring(4,6); var day         = dateString.substring(6,8);  var date        = new Date(year, month-1, day); 
  
==============================
2208 at  Tue Oct 12 2021 13:29:51 GMT+0100 (GMT+01:00)
==============================
