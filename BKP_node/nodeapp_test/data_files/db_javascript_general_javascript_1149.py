==============================
 express ejs  
==============================
let express = require('express'); let app = express();  app.set('view engine', 'ejs');  app.get('/', (req, res) => {   res.render('index', {foo: 'FOO'}); });  app.listen(4000, () => console.log('Example app listening on port 4000!'));
 <%- include('./partials/nav.ejs') %>
<%- include('partials/messages'); %>
npm install ejs	//install ejs in cmd
  
==============================
1149 at  Tue Oct 12 2021 13:28:03 GMT+0100 (GMT+01:00)
==============================
