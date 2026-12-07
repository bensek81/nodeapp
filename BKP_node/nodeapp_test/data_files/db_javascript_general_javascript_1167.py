==============================
 express serve public  
==============================
app.use('/', express.static('public'));
 app.use('/static', express.static(__dirname + '/public'));  
app.use(express.static('public')) 
  
==============================
1167 at  Tue Oct 12 2021 13:28:06 GMT+0100 (GMT+01:00)
==============================
