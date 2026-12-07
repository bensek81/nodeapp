==============================
 frameworks  nodejs  read data from url node js  
==============================
var http = require('http');

var options = {
    host: 'google.com',
    path: '/'
}
var request = http.request(options, function (res) {
    var data = '';
    res.on('data', function (chunk) {
        data += chunk;
    });
    res.on('end', function () {
        console.log(data);

    });
});
request.on('error', function (e) {
    console.log(e.message);
});
request.end();  
==============================
881 at  Thu Oct 14 2021 20:42:03 GMT+0100 (GMT+01:00)
==============================
