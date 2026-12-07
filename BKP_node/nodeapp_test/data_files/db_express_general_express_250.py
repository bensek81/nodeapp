==============================
express  request entity too large express  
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
app.use(express.urlencoded({limit: '50mb'}));axios({
  url: url,
  method: "POST", <- PUT, DELETE, UPDATE, PATCH
  data: fromData, <- the form data the include the large file
  maxContentLength: "infinity", <- for large content, base64
  maxBodyLength: "infinity", <- do the same above
})  
==============================
250 at  Fri Oct 22 2021 12:16:20 GMT+0100 (GMT+01:00)
==============================
