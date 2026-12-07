75

Thu Oct 14 2021 19:39:52 GMT+0000 (temps universel coordonné)

 frameworks  nodejs  axios node js set user agent

axios
    .get(`url`, {
        headers: {
            'User-Agent': 'YOUR-SERVICE-NAME'
        }
    })
    .then(response => {

        // here will be cheerio scraping
    })
    .catch(function(e) {
        console.log(e);
    });

