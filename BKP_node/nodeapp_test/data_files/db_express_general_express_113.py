==============================
express  express load a page  
==============================
const express = require('express');
const app = express();
const path = require('path');
const router = express.Router();

router.get('/',function(req,res){
  res.sendFile(path.join(__dirname, '/index.html'));
  //__dirname : It will resolve to your project folder.
});

// To go back a folder from __dirname
router.get('/about',function(req,res){
  res.sendFile(path.join(__dirname, '../somefolder/about.html'));
});  
==============================
113 at  Fri Oct 22 2021 12:16:05 GMT+0100 (GMT+01:00)
==============================
