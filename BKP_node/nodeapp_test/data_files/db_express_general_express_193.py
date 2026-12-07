==============================
express  how express serve public folder  
==============================
// projectDirectory/src/index.js
const path = require('path')
const publicDirectoryPath = path.join(__dirname, '../public')
app.use(express.static(publicDirectoryPath))

// projectDirectory/public -> create index.html
// localhost:3000/index.html -> Here you go..

app.use('/', express.static('public'));  
==============================
193 at  Fri Oct 22 2021 12:16:13 GMT+0100 (GMT+01:00)
==============================
