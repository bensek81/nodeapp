==============================
express  using multiparty with node js express  
==============================
var express = require('express');
var multiparty = require('connect-multiparty'),
    multipartyMiddleware = multiparty({ uploadDir: './imagesPath' });

var router = express.Router();

router.post('/', multipartyMiddleware, function(req, res) {
  console.log(req.body, req.files);
  var file = req.files.file;
  console.log(file.name);
  console.log(file.type);
  res.status(200).send('OK');
});

module.exports = router;  
==============================
272 at  Fri Oct 22 2021 12:16:22 GMT+0100 (GMT+01:00)
==============================
