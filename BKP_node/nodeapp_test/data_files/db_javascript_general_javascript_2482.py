==============================
 javascript object to params string  
==============================
var queryString = Object.keys(params).map(key => key + '=' + params[key]).join('&');
  
==============================
2482 at  Tue Oct 12 2021 13:30:21 GMT+0100 (GMT+01:00)
==============================
