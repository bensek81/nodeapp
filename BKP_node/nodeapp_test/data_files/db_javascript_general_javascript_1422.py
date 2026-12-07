==============================
 get the domain name in javascript  
==============================
const url = 'https://www.mydomain.com/blog?search=hello&world'; const domain = (new URL(url)).hostname.replace('www.','');
var url = window.location.href; var domain = url.replace('http://','').replace('https://','').split(/[/?#]/)[0]; 
window.location.hostname
  
==============================
1422 at  Tue Oct 12 2021 13:28:32 GMT+0100 (GMT+01:00)
==============================
