==============================
 javascript get url path  
==============================
var currentUrl = window.location.href;
window.location.pathname
var newURL = window.location.protocol + "//" + window.location.host + "/" + window.location.pathname + window.location.search
var reg = /.+?\:\/\/.+?(\/.+?)(?:#|\?|$)/; var pathname = reg.exec( 'http://www.somedomain.com/account/search?filter=a#top' )[1]; 
  
==============================
2363 at  Tue Oct 12 2021 13:30:09 GMT+0100 (GMT+01:00)
==============================
