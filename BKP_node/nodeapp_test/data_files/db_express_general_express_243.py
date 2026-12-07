==============================
express  public static expressjs  
==============================
app.use('/', express.static('public'));//please read the expressjs docs
//  https://expressjs.com/en/starter/static-files.htmlapp.use('/static', express.static(__dirname + '/public'));

const path = require('path')
app.use('/static', express.static(path.join(__dirname, 'public')))
  
==============================
243 at  Fri Oct 22 2021 12:16:19 GMT+0100 (GMT+01:00)
==============================
