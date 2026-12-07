==============================
 frameworks  nodejs  how to install request module in node js  
==============================
npm install requestconst request = require('request');
request('http://www.google.com', function (error, response, body) {
  console.error('error:', error); // Print the error if one occurred
  console.log('statusCode:', response && response.statusCode); // Print the response status code if a response was received
  console.log('body:', body); // Print the HTML for the Google homepage.
});  
==============================
283 at  Thu Oct 14 2021 20:40:31 GMT+0100 (GMT+01:00)
==============================
