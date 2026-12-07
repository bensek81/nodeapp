==============================
 frameworks  nodejs  how to download array of files from aws s3 using aws sdk in nodejs  
==============================
const exec = require('child_process').exec;
exec('aws s3 sync s3://yourbucket .', (err, stdout, stderr) => {});function listFiles(cb) {
    s3.stuff(params, cb);
}
function downlaodFile(key, cb) {
    s3.stuff(key, cb);
}
listFiles(function (err, fileKeys) {
    if (err) {
        throw err;//don't really but this is just an example
    }
    async.each(fileKeys, downloadFile, function done(err) {
        if (err) {
            throw err;
        }
    });
});  
==============================
253 at  Thu Oct 14 2021 20:40:28 GMT+0100 (GMT+01:00)
==============================
