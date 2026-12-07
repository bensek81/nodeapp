==============================
 node download s3 file  
==============================
const AWS = require('aws-sdk'); AWS.config.update(   {     accessKeyId: "....",     secretAccessKey: "...",     region: 'ap-southeast-1'   } ); const s3 = new AWS.S3(); const options = {   Bucket    : '/bucket-url',   Key    : fileKey, }; const fileStream = s3.getObject(options).createReadStream(); fileStream.pipe(res);
  
==============================
3660 at  Tue Oct 12 2021 13:32:23 GMT+0100 (GMT+01:00)
==============================
