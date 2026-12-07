==============================
 frameworks  nodejs  node sass version react  
==============================
yarn add node-sass@4.14.1var sass = require('node-sass');
sass.render({
  file: scss_filename,
  [, options..]
}, function(err, result) { /*...*/ });
// OR
var result = sass.renderSync({
  data: scss_content
  [, options..]
});  
==============================
652 at  Thu Oct 14 2021 20:41:36 GMT+0100 (GMT+01:00)
==============================
