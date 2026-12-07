==============================
express  static folder express  
==============================
app.use('/', express.static('public'));// dependencies
const path = require('path');

// set static folder
app.set(express.static(path.join(__dirname, 'public')));app.use(express.static('public'))
app.use(express.static('files'))
  
==============================
267 at  Fri Oct 22 2021 12:16:22 GMT+0100 (GMT+01:00)
==============================
