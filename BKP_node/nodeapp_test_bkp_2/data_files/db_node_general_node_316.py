==============================
 frameworks  nodejs  how to split index.js to routes nodejs  
==============================
var express = require('express');
var router = express.Router();

// middleware that is specific to this router
router.use(function timeLog (req, res, next) {
  console.log('Time: ', Date.now());
  next();
});
// define the home page route
router.get('/', function (req, res) {
  res.send('Birds home page');
});
// define the about route
router.get('/about', function (req, res) {
  res.send('About birds');
});

module.exports = router;  
==============================
316 at  Thu Oct 14 2021 20:40:35 GMT+0100 (GMT+01:00)
==============================
