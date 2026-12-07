1413

Mon Oct 04 2021 19:27:00 GMT+0100 (GMT+01:00)

  code-examples  javascript  js get the week monday to friday date  ?

var currentDate = new Date();
var firstday = new Date(currentDate.setDate(currentDate.getDate() - currentDate.getDay())).toUTCString();
var lastday = new Date(currentDate.setDate(currentDate.getDate() - currentDate.getDay() + 7)).toUTCString();
console.log(firstday, lastday)

