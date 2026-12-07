==============================
 How to parse POST requests with express nodejs  
==============================
const express = require('express'); const bodyParser = require('body-parser');  const app = express(); app.use(bodyParser.urlencoded({ extended: true }));  app.post('/post-test', (req, res) => {     console.log('Got body:', req.body);     res.sendStatus(200); });  app.listen(8080, () => console.log(`Started server at http://localhost:8080!`));
  
==============================
249 at  Mon Oct 11 2021 12:22:22 GMT+0100 (GMT+01:00)
==============================
