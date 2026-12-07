27

Thu Oct 14 2021 19:39:45 GMT+0000 (temps universel coordonné)

 frameworks  nodejs  How to parse POST requests with express nodejs

const express = require('express');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.urlencoded({
    extended: true
}));

app.post('/post-test', (req, res) => {
    console.log('Got body:', req.body);
    res.sendStatus(200);
});

app.listen(8080, () => console.log(`Started server at http://localhost:8080!`));

