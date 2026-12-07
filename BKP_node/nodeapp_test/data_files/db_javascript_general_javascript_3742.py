==============================
 npm err! 503 service unavailable proxy  
==============================
first add this: - npm config set registry http://registry.npmjs.org/  If your organization use proxy , add proxy :  - npm config set proxy "http://username:password@proxy-url:proxy-port"  - npm config set https-proxy "http://username:password@proxy-url:proxy-port"
  
==============================
3742 at  Tue Oct 12 2021 13:32:31 GMT+0100 (GMT+01:00)
==============================
