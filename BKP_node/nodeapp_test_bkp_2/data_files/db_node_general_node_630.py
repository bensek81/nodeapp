==============================
 frameworks  nodejs  node proxy nginx digital  
==============================
server {
...
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
...
}  
==============================
630 at  Thu Oct 14 2021 20:41:34 GMT+0100 (GMT+01:00)
==============================
