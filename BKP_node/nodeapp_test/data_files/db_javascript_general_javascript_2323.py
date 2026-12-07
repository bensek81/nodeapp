==============================
 javascript get domain  
==============================
var currentUrl = window.location.href;
const url = 'https://www.mydomain.com/blog?search=hello&world'; const domain = (new URL(url)).hostname.replace('www.','');
var url = window.location.href; var domain = url.replace('http://','').replace('https://','').split(/[/?#]/)[0]; 
console.log(window.location.origin);
window.location.hostname
  
==============================
2323 at  Tue Oct 12 2021 13:30:05 GMT+0100 (GMT+01:00)
==============================
