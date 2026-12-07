==============================
 ngingx proxy express get real ip  
==============================
1) app.set('trust proxy', true) in your Express app. 2) Add proxy_set_header X-Forwarded-For $remote_addr in   the Nginx configuration for your server block. // sudo nano /etc/nginx/sites-available/default
  
==============================
3647 at  Tue Oct 12 2021 13:32:21 GMT+0100 (GMT+01:00)
==============================
