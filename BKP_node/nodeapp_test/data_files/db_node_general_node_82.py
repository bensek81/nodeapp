==============================
 frameworks  nodejs  buffer to image nodejs  
==============================
var request = require('request').defaults({ encoding: null });
request.get(s3Url, function (err, res, body) {
      //process exif here
});function toBase64(arr) {
   //arr = new Uint8Array(arr) if it's an ArrayBuffer
   return btoa(
      arr.reduce((data, byte) => data + String.fromCharCode(byte), '')
   );
}

$('#two').prepend($('<img>',{id:'theImg2',src:`data:image/png;base64,${toBase64( selected[0].image2.data)}`}))

  
==============================
82 at  Thu Oct 14 2021 20:39:53 GMT+0100 (GMT+01:00)
==============================
