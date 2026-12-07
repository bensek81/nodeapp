==============================
 make minutes have 0 in javascript  
==============================
String(date.getMinutes()).padStart(2, "0");  sets expected result as having two digits, if one is missing replace it with 0; 
mins = ('0'+current_date.getMinutes()).slice(-2);
  
==============================
3523 at  Tue Oct 12 2021 13:32:08 GMT+0100 (GMT+01:00)
==============================
