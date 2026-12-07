==============================
 nodejs open default browser on specific web page  
==============================
$ npm install opn  //////////////////////////////////////////  var opn = require('opn');  // opens the url in the default browser  opn('http://sindresorhus.com');  // specify the app to open in  opn('http://sindresorhus.com', {app: 'firefox'});
  
==============================
3720 at  Tue Oct 12 2021 13:32:29 GMT+0100 (GMT+01:00)
==============================
