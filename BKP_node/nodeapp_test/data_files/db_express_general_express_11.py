==============================
express  PayloadTooLargeError: request entity too large using express json middleware  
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
11 at  Fri Oct 22 2021 12:15:53 GMT+0100 (GMT+01:00)
==============================
