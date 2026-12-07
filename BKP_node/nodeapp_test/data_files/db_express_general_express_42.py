==============================
express  download binary files in express  
==============================
var options = {
    method: 'GET',
    host: 'localhost',
    port: port,
    path: '/file'
  };

var request = http.request(options, function(response) { 
  var data = []; 

  response.on('data', function(chunk) { 
    data.push(chunk); 
  }); 

  response.on('end', function() { 
    data = Buffer.concat(data); // do something with data 
  }); 
}); 

request.end();
  
==============================
42 at  Fri Oct 22 2021 12:15:57 GMT+0100 (GMT+01:00)
==============================
