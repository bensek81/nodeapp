==============================
express  express serve static  
==============================
app.use('/', express.static('public'));app.use('/static', express.static(__dirname + '/public'));

app.use(express.static('public'))
app.use(express.static('files'))
const path = require('path')
app.use('/static', express.static(path.join(__dirname, 'public')))
app.use(express.static('public'))
  
==============================
153 at  Fri Oct 22 2021 12:16:09 GMT+0100 (GMT+01:00)
==============================
