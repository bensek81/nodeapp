==============================
 frameworks  nodejs  nodejs aws s3 bucket delete item  
==============================
var params = {  Bucket: 'your bucket', Key: 'your object' };

s3.deleteObject(params, function(err, data) {
  if (err) console.log(err, err.stack);  // error
  else     console.log();                 // deleted
});  
==============================
691 at  Thu Oct 14 2021 20:41:41 GMT+0100 (GMT+01:00)
==============================
