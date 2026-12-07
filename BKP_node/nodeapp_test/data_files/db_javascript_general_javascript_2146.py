==============================
 javascript check if variable exists  
==============================
if (typeof myVar !== 'undefined') {      // myVar is defined  }
var status = 'Variable exists'  try {   myVar } catch (ReferenceError) {   status = 'Variable does not exist' }  console.log(status)
  
==============================
2146 at  Tue Oct 12 2021 13:29:45 GMT+0100 (GMT+01:00)
==============================
