177

Thu Oct 14 2021 19:40:08 GMT+0000 (temps universel coordonné)

 frameworks  nodejs  fetch data from external url nodejs

const fetch = require('node-fetch');

app.get('/', function(req, res) {
    var url = 'https://api.darksky.net/forecast/<API KEY>/37.8267,-122.4233';

    fetch(url)
        .then(res => res.json())
        .then(data => {
            res.send({
                data
            });
        })
        .catch(err => {
            res.send(err);
        });
});

