201

Mon Oct 04 2021 19:24:19 GMT+0100 (GMT+01:00)

  code-examples  javascript  angular run behind  proxy  ?

# Create Proxy file proxy.conf.json in root folder with the below content {
        "/api/*": {
            "target": "http://localhost:8080",
            "secure": false,
            "logLevel": "debug",
            "changeOrigin": true,
            "pathRewrite": {
                "^/api": ""
            } // needed if you want to change api to empty when calling your backend service   } }  # when you run use  ng serve --proxy-config proxy.conf.json

