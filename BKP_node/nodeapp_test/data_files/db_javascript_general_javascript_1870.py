==============================
 how to use keytar electron  
==============================
const keytar = require('keytar');  keytar.setPassword('KeytarTest', 'AccountName', 'secret');  const secret = keytar.getPassword('KeytarTest', 'AccountName'); secret.then((result) => {     console.log("result: "+ result); // result will be 'secret' });
  
==============================
1870 at  Tue Oct 12 2021 13:29:17 GMT+0100 (GMT+01:00)
==============================
