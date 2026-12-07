==============================
 js get the week monday to friday date  
==============================
var currentDate = new Date(); var firstday = new Date(currentDate.setDate(currentDate.getDate() - currentDate.getDay())).toUTCString(); var lastday = new Date(currentDate.setDate(currentDate.getDate() - currentDate.getDay() + 7)).toUTCString(); console.log(firstday, lastday)
  
==============================
3242 at  Tue Oct 12 2021 13:31:37 GMT+0100 (GMT+01:00)
==============================
