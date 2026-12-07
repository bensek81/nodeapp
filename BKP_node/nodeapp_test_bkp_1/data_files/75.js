75

Thu Oct 14 2021 20:39:52 GMT+0100 (GMT+01:00)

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

