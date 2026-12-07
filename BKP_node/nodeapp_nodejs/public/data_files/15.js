15

Thu Oct 14 2021 19:39:42 GMT+0000 (temps universel coordonné)

 frameworks  nodejs  413 payload too large nodejs

app.use(express.json({
    limit: '50mb'
}));
app.use(express.urlencoded({
    limit: '50mb'
}));
var bodyParser = require('body-parser');
app.use(bodyParser.json({
    limit: "50mb"
}));
app.use(bodyParser.urlencoded({
    limit: "50mb",
    extended: true,
    parameterLimit: 50000
}));
app.use(express.json({
    limit: '50mb'
}));
app.use(express.urlencoded({
    limit: '50mb'
}));

