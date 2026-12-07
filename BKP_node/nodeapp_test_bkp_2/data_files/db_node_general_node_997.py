==============================
 frameworks  nodejs  width and height with node js  
==============================
gm = require('gm');

// obtain the size of an image
gm('test.jpg')
.size(function (err, size) {
  if (!err) {
    console.log('width = ' + size.width);
    console.log('height = ' + size.height);
  }
});
var sizeOf = require('image-size');
sizeOf('images/funny-cats.png', function (err, dimensions) {
  console.log(dimensions.width, dimensions.height);
});
  
==============================
997 at  Thu Oct 14 2021 20:42:34 GMT+0100 (GMT+01:00)
==============================
