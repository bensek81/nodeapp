1665

Mon Oct 04 2021 19:27:34 GMT+0100 (GMT+01:00)

  code-examples  javascript  number of properties in object javascript  ?

let count = Object.keys(myobj).length
//To count objects own enumarable properties const objectName={example:10} console.log(Object.keys(objectName).length)
let count = 0;
for (let k in myobj)
    if (myobj.hasOwnProperty(k)) count++;

