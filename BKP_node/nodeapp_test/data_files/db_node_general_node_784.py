==============================
 frameworks  nodejs  nodejs open default browser on specific web page  
==============================
$ npm install opn

//////////////////////////////////////////

var opn = require('opn');

// opens the url in the default browser 
opn('http://sindresorhus.com');

// specify the app to open in 
opn('http://sindresorhus.com', {app: 'firefox'});  
==============================
784 at  Thu Oct 14 2021 20:41:51 GMT+0100 (GMT+01:00)
==============================
