==============================
 nginx: [emerg] bind() to 0.0.0.0:80 failed (98: Address already in use)  
==============================
sudo pkill -f nginx & wait $! sudo systemctl start nginx 
  
==============================
3648 at  Tue Oct 12 2021 13:32:21 GMT+0100 (GMT+01:00)
==============================
