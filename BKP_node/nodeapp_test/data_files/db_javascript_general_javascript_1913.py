==============================
 if string javascript  
==============================
if (typeof myVar === 'string') { /* code */ };
if (typeof myVar === 'string'){      //I am indeed a string  }
function isString(x) {   return Object.prototype.toString.call(x) === "[object String]" } 
let eventValue = event.target.value;      if (/^\d+$/.test(eventValue)) {       eventValue = parseInt(eventValue, 10);     }  //If value is a string, it converts to integer.   //Otherwise it remains integer.
  
==============================
1913 at  Tue Oct 12 2021 13:29:22 GMT+0100 (GMT+01:00)
==============================
