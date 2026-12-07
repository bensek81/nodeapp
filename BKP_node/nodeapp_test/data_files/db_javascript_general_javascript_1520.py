==============================
 how express serve public folder  
==============================
// projectDirectory/src/index.js const path = require('path') const publicDirectoryPath = path.join(__dirname, '../public') app.use(express.static(publicDirectoryPath))  // projectDirectory/public -> create index.html // localhost:3000/index.html -> Here you go..  
app.use('/', express.static('public'));
  
==============================
1520 at  Tue Oct 12 2021 13:28:42 GMT+0100 (GMT+01:00)
==============================
