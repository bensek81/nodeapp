==============================
 frameworks  nodejs  nodejs bodyparser form data  
==============================
var bodyParser = require('body-parser');
var multer = require('multer');
var forms = multer();

// apply them

app.use(bodyParser.json());
app.use(forms.array()); 
app.use(bodyParser.urlencoded({ extended: true }));

// how to use

router.post('/', function(req, res) {
    console.log(req.body);
    console.log('received the widget request');
});
const express = require('express')
const app = express()

app.use(express.urlencoded())
  
==============================
695 at  Thu Oct 14 2021 20:41:41 GMT+0100 (GMT+01:00)
==============================
