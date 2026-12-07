==============================
 simple node rest  
==============================
const express = require('express') const router = express.Router()  const handleGetService = require('../myservice')  router.get('/', handleGetService);
  
==============================
4421 at  Tue Oct 12 2021 13:33:38 GMT+0100 (GMT+01:00)
==============================
