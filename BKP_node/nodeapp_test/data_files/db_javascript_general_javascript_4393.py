==============================
 set value input date javascript  
==============================
var date = new Date(); var currentDate = date.toISOString().substring(0,10); var currentTime = date.toISOString().substring(11,16);  document.getElementById('currentDate').value = currentDate; document.getElementById('currentTime').value = currentTime;
  
==============================
4393 at  Tue Oct 12 2021 13:33:35 GMT+0100 (GMT+01:00)
==============================
