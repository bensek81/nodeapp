==============================
express  get post request content express  
==============================
const express = require('express');
const bodyParser = require('body-parser');

const app = express();
app.post('/', (req, res) => {
    console.log('Got body:', req.body);
    res.sendStatus(200);
});

app.listen(8080, () => console.log(`Started server at http://localhost:8080!`));
  
==============================
188 at  Fri Oct 22 2021 12:16:13 GMT+0100 (GMT+01:00)
==============================
