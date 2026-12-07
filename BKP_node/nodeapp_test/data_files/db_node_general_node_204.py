==============================
 frameworks  nodejs  get query string javascript nodejs  
==============================
const querystring = require('querystring');
const url = "http://example.com/index.html?code=string&key=12&id=false";
const qs = "code=string&key=12&id=false";

console.log(querystring.parse(qs));
// > { code: 'string', key: '12', id: 'false' }

console.log(querystring.parse(url));  
==============================
204 at  Thu Oct 14 2021 20:40:20 GMT+0100 (GMT+01:00)
==============================
