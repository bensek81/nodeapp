==============================
 frameworks  nodejs  payload too large nodejs  
==============================
app.use(bodyParser.json({
  limit: '50mb'
}));

app.use(bodyParser.urlencoded({
  limit: '50mb',
  parameterLimit: 100000,
  extended: true 
}));
app.use(express.json({limit: '50mb'}));
app.use(express.urlencoded({limit: '50mb'}));  
==============================
854 at  Thu Oct 14 2021 20:42:01 GMT+0100 (GMT+01:00)
==============================
