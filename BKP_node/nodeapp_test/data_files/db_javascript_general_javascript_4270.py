==============================
 req.body is undefined  
==============================
var bodyParser = require('body-parser') var app = express()  // parse application/x-www-form-urlencoded app.use(bodyParser.urlencoded({ extended: false }))  // parse application/json app.use(bodyParser.json())
  
==============================
4270 at  Tue Oct 12 2021 13:33:23 GMT+0100 (GMT+01:00)
==============================
