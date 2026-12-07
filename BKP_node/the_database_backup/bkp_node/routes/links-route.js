var express = require('express');
var router = express.Router();

var linkController = require('../controllers/link-controller');
var db = require('../database');
// another routes also appear here
// this script to fetch data from MySQL d

// to show data 
router.get('/show/:id', linkController.showData);
router.post('/search_link_ajax', linkController.search_term_Data);
router.get('/link-search', function(req, res, next) {
    data = [];
res.render('link_search', {
            title: 'link search',
            link_search_data: data
        });
});



router.post('/endpoint', function(req, res) {
    console.log("req.body from endpoint");
    console.dir(req.body);
    console.log("req.body.question");
    console.dir(req.body.question);
    var obj = {};
    var data_rep = 'ceci est ma reponse de la part de endpoint';
    res.send(data_rep);

    /*console.log('body: ' + JSON.stringify(req.body));
    res.send(req.body);*/
});



var showKeysValues = function (obj) 
{
  var keys = [];
  var values = [];
  for (var key in obj) 
  {
    keys.push(key.toString() + "");    
    values.push(obj[key].toString() + "");    
  }    
    console.log(" { " + keys + " }"); 
    console.log(" { " + values + " }"); 
}

router.get('/search', function(req, res) {
db.query('SELECT title FROM general_tryit WHERE title LIKE "%' + req.query.key + '%"',
function(err, rows, fields) {
if (err) throw err;
var data = [];
for (i = 0; i < rows.length; i++) {
data.push(rows[i].title);
}
/*console.log("sending data_ajax_general_tryit");
console.dir(data);*/

res.send(JSON.stringify(data));
});
});

router.get('/links-list', function(req, res, next) {
    
    var sql = 'SELECT * FROM general_tryit';
    db.query(sql, function(err, data, fields) {
        if (err) throw err;
        hljs = require('highlight.js');
        const beautify = require('beautify');
        for (var key in data) 
		  {
		  	/*CSS/JS/JSON/HTML/XML*/
            data[key].title = data[key].title.replace(/code-examples/gi,"");
            data[key].description = beautify(data[key].description, {format: 'js'});
            /* load the library and ALL languages*/
            /*data[key].description = hljs.highlightAuto(data[key].description).value;*/
           
		    /*console.dir(data[key]);*/   
		  }  
        
        res.render('links-list', {
            title: 'links List',
            linkData: data
        });
    });
});
module.exports = router;