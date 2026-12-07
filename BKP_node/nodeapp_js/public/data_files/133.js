133

Tue Oct 12 2021 12:26:14 GMT+0000 (temps universel coordonné)

 How to parse POST requests with express nodejs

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

