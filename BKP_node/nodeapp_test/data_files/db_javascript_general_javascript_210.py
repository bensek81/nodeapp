==============================
 Multiple Identical Options in Switch Statements  
==============================
function sequentialSizes(val) {   var answer = "";      switch(val) {     case 1:     case 2:     case 3:       answer = "Low";       break;     case 4:     case 5:     case 6:       answer = "Mid";       break;     case 7:     case 8:     case 9:       answer = "High";       break;   }    return answer; } 
  
==============================
210 at  Tue Oct 12 2021 13:26:22 GMT+0100 (GMT+01:00)
==============================
