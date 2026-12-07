1375

Mon Oct 04 2021 19:26:55 GMT+0100 (GMT+01:00)

  code-examples  javascript  js count keys in object  ?

let count = Object.keys(myobj).length
Object.keys(obj).length
let count = 0;
for (let k in myobj)
    if (myobj.hasOwnProperty(k)) count++;

