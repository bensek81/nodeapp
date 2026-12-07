==============================
 frameworks  nodejs  node red reverse proxy for ui to root  
==============================
Server {
  Servername example.com
  
  location / {
  ProxyPass example.com:1880/ui
  }
}  
==============================
642 at  Thu Oct 14 2021 20:41:35 GMT+0100 (GMT+01:00)
==============================
