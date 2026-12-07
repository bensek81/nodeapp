==============================
express  ngingx proxy express get real ip  
==============================
1) app.set('trust proxy', true) in your Express app.
2) Add proxy_set_header X-Forwarded-For $remote_addr in
  the Nginx configuration for your server block.
// sudo nano /etc/nginx/sites-available/default  
==============================
217 at  Fri Oct 22 2021 12:16:16 GMT+0100 (GMT+01:00)
==============================
