133

Mon Oct 04 2021 19:24:11 GMT+0100 (GMT+01:00)

  code-examples  javascript  access-control-allow-origin  ?

app.use(function(req, res, next) {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Headers", "X-Requested-With");
    next();
});

