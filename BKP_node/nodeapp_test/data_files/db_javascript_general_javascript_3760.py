==============================
 number of properties in object javascript  
==============================
let count = Object.keys(myobj).length
//To count objects own enumarable properties const objectName={example:10} console.log(Object.keys(objectName).length)
let count = 0; for (let k in myobj) if (myobj.hasOwnProperty(k)) count++;
  
==============================
3760 at  Tue Oct 12 2021 13:32:32 GMT+0100 (GMT+01:00)
==============================
