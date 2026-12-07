==============================
 how to extract domain name of url of current page in javascript  
==============================
var url = window.location.href; var domain = url.replace('http://','').replace('https://','').split(/[/?#]/)[0]; 
  
==============================
1647 at  Tue Oct 12 2021 13:28:55 GMT+0100 (GMT+01:00)
==============================
