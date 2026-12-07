==============================
express  swagger ui express  
==============================
// To load your swagger specification yaml file you need to use a module able to convert 
// yaml to json; for instance yamljs.

>> npm install --save yamljs

const express = require('express');
const app = express();
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const swaggerDocument = YAML.load('./swagger.yaml');

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));npm install --save yamljs
ldksf  
==============================
268 at  Fri Oct 22 2021 12:16:22 GMT+0100 (GMT+01:00)
==============================
