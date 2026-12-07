156

Thu Oct 14 2021 19:40:04 GMT+0000 (temps universel coordonné)

 frameworks  nodejs  download image in nodejs

const request = require('request');
const fs = require('fs');

async function download(url, dest) {

    /* Create an empty file where we can save data */
    const file = fs.createWriteStream(dest);

    /* Using Promises so that we can use the ASYNC AWAIT syntax */
    await new Promise((resolve, reject) => {
            request({
                    /* Here you should specify the exact link to the file you are trying to download */
                    uri: url,
                    gzip: true,
                })
                .pipe(file)
                .on('finish', async () => {
                    console.log(`The file is finished downloading.`);
                    resolve();
                })
                .on('error', (error) => {
                    reject(error);
                });
        })
        .catch((error) => {
            console.log(`Something happened: ${error}`);
        });
}

// example

(async () => {
    const data = await download('https://random.dog/vh7i79y2qhhy.jpg', './images/image.jpg');
    console.log(data); // The file is finished downloading.
})();
var fs = require('fs'),
    request = require('request');

var download = function(uri, filename, callback) {
    request.head(uri, function(err, res, body) {
        console.log('content-type:', res.headers['content-type']);
        console.log('content-length:', res.headers['content-length']);

        request(uri).pipe(fs.createWriteStream(filename)).on('close', callback);
    });
};

download('https://www.google.com/images/srpr/logo3w.png', 'google.png', function() {
    console.log('done');
});

