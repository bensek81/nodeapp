858

Thu Oct 14 2021 20:42:01 GMT+0100 (GMT+01:00)

 frameworks  nodejs  post nodejs

const axios = require('axios')

axios
    .post('https://whatever.com/todos', {
        todo: 'Buy the milk'
    })
    .then(res => {
        console.log(`statusCode: ${res.statusCode}`)
        console.log(res)
    })
    .catch(error => {
        console.error(error)
    }) app.post(url, function(res, response) {
        res.sendFile(~);
    });

