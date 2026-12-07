==============================
 javascript get domain name from string  
==============================
const url = 'https://www.mydomain.com/blog?search=hello&world'; const domain = (new URL(url)).hostname.replace('www.','');
  
==============================
2324 at  Tue Oct 12 2021 13:30:05 GMT+0100 (GMT+01:00)
==============================
