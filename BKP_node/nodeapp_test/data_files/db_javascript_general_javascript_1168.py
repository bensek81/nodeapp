==============================
 express serve static files  
==============================
var express = require('express'); var app = express(); var path = require('path');  //app.use(express.static(__dirname)); // Current directory is root app.use(express.static(path.join(__dirname, 'public'))); //  "public" off of current is root  app.listen(80); console.log('Listening on port 80');
app.use('/', express.static('public'));
// dependencies const path = require('path');  // set static folder app.set(express.static(path.join(__dirname, 'public')));
 app.use('/static', express.static(__dirname + '/public'));  
app.use(express.static('public')) app.use(express.static('files')) 
app.use(express.static('directoryName')) #store the files in the directory as if you were making a website without express
  
==============================
1168 at  Tue Oct 12 2021 13:28:06 GMT+0100 (GMT+01:00)
==============================
