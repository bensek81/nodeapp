==============================
 frameworks  nodejs  nodejs watermark image  
==============================
//Install
npm install imaginary --save

//Import 
var fs = require('fs')
var imaginary = require('imaginary')
var serverUrl = 'localhost:8080'

imaginary('myImage.jpg')
  .server(serverUrl)
  .watermark({ text: 'copyright' })
  .on('error', function (err) {
    console.error('Cannot resize the image:', err)
  })
  .pipe(fs.createWriteStream('markedImage.jpg'))
  
==============================
833 at  Thu Oct 14 2021 20:41:57 GMT+0100 (GMT+01:00)
==============================
