==============================
 frameworks  nodejs  nodejs aws s3 stream upload  
==============================
inputStream
  .pipe(uploadFromStream(s3));

function uploadFromStream(s3) {
  var pass = new stream.PassThrough();

  var params = {Bucket: BUCKET, Key: KEY, Body: pass};
  s3.upload(params, function(err, data) {
    console.log(err, data);
  });

  return pass;
}
  
==============================
692 at  Thu Oct 14 2021 20:41:41 GMT+0100 (GMT+01:00)
==============================
