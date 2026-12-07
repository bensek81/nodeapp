==============================
 js get base url  
==============================
var url = window.location.origin;
console.log(window.location.origin);
var base_url = window.location.origin;  var host = window.location.host;  var pathArray = window.location.pathname.split( '/' ); 
suppose that you have a page with this address: http://sub.domain.com/virtualPath/page.htm. use the following in page code to achive those results:  window.location.host : you'll get sub.domain.com:8080 or sub.domain.com:80 window.location.hostname : you'll get sub.domain.com window.location.protocol : you'll get http: window.location.port : you'll get 8080 or 80 window.location.pathname : you'll get /virtualPath window.location.origin : you'll get http://sub.domain.com *****
  
==============================
3217 at  Tue Oct 12 2021 13:31:35 GMT+0100 (GMT+01:00)
==============================
