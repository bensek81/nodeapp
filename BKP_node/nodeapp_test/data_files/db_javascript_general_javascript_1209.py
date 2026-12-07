==============================
 find leap year javascript  
==============================
function isLeap(year) {    if (year % 4 === 0) {       if (year % 100 === 0){          if (year % 400 == 0){             return ("Leap year.");          } else {             return ("Not leap year.");          }       } else {          return ("Leap year.");       }    } else{       return ("Not leap year.");    } }
function isLeapYear(year){ 	if(year % 400 === 0 && year % 4 === 0){       return true     } else {       return false     } }
  
==============================
1209 at  Tue Oct 12 2021 13:28:10 GMT+0100 (GMT+01:00)
==============================
