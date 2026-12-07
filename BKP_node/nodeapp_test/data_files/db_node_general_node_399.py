==============================
 frameworks  nodejs  nginx reverse proxy node js  
==============================
. . .
    location / {
        proxy_pass http://localhost:8080;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}  
==============================
399 at  Thu Oct 14 2021 20:40:44 GMT+0100 (GMT+01:00)
==============================
