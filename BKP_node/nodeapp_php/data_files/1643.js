1643

Mon Oct 04 2021 19:27:31 GMT+0100 (GMT+01:00)

  code-examples  javascript  npm ERR! 503 Service Unavailable: npm@latest  ?

first add this: -npm config set registry http: //registry.npmjs.org/  If your organization use proxy , add proxy :  - npm config set proxy "http://username:password@proxy-url:proxy-port"  - npm config set https-proxy "http://username:password@proxy-url:proxy-port"

