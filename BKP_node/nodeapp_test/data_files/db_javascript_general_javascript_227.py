==============================
 PayloadTooLargeError: request entity too large  
==============================
app.use(bodyParser.json({   limit: '50mb' }));  app.use(bodyParser.urlencoded({   limit: '50mb',   parameterLimit: 100000,   extended: true  })); 
app.use(express.json({limit: '50mb'})); app.use(express.urlencoded({limit: '50mb'}));
  
==============================
227 at  Tue Oct 12 2021 13:26:23 GMT+0100 (GMT+01:00)
==============================
