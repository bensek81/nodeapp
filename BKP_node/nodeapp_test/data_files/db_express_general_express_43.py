==============================
express  ejs express layouts  
==============================
let express = require('express');
let app = express();

app.set('view engine', 'ejs');

app.get('/', (req, res) => {
  res.render('index', {foo: 'FOO'});
});

app.listen(4000, () => console.log('Example app listening on port 4000!'));var express = require('express');
var expressLayouts = require('express-ejs-layouts'); 
var app = express(); app.set('view engine', 'ejs');
app.use(expressLayouts); 
app.get('/', function(req, res) { 
  var locals = {    
    title: 'Page Title',    
    description: 'Page Description',    
    header: 'Page Header'  };
  res.render('the-view', locals);
}); app.listen(3000);  
==============================
43 at  Fri Oct 22 2021 12:15:57 GMT+0100 (GMT+01:00)
==============================
