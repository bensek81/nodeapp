102

Thu Oct 14 2021 19:39:55 GMT+0000 (temps universel coordonné)

 frameworks  nodejs  configuration file must specify a supported nodejs10 version that is compatible with the runtime specified in the deployment.

Add this to package.json:
    "engines": {
        "node": ">=10.0"
    }

