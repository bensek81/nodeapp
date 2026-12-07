==============================
 react nginx returns 404 after reload  
==============================
Change location in Nginx to this code below  location / {  try_files $uri /index.html; }
  
==============================
4061 at  Tue Oct 12 2021 13:33:02 GMT+0100 (GMT+01:00)
==============================
