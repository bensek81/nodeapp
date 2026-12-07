==============================
express  express server replit  
==============================
const express = require('express');
const bodyParser = require('body-parser');

const app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use(express.static('public'));

app.get('/', (req, res) => {
	res.send('Hello Express app');
});

app.listen(3000, () => console.log('server started'));  
==============================
154 at  Fri Oct 22 2021 12:16:09 GMT+0100 (GMT+01:00)
==============================
