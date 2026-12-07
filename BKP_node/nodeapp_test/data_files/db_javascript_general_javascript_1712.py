==============================
 how to get tomorrow date in javascript  
==============================
let today = new Date(); let tomorrow = new Date();  tomorrow.setDate(today.getDate() + 1);  console.log('Today: ' + today); console.log('Tomorrow: ' + tomorrow);
var currentDate = new Date(new Date().getTime() + 24 * 60 * 60 * 1000); var day = currentDate.getDate() var month = currentDate.getMonth() + 1 var year = currentDate.getFullYear() document.write("<b>" + day + "/" + month + "/" + year + "</b>")
  
==============================
1712 at  Tue Oct 12 2021 13:29:01 GMT+0100 (GMT+01:00)
==============================
