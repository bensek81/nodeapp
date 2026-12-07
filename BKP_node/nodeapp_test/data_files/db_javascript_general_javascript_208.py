==============================
 Module not found: Error: Can't resolve 'core-js/modules/es6.object.create  
==============================
solution install core-js@2.6.5
// solution install core-js@2.6.5 // create babel.config.js // copy this in babel config.js // and load babel.config.js in entry point  require('@babel/register')({ 	extends: './.babelrc', 	ignore: [/node_modules/], 	extensions: ['.js', '.jsx', 'ts', '.tsx'], });  require('core-js/es5'); require('core-js/es6'); require('core-js/library'); require('core-js/stage/0'); require('regenerator-runtime/runtime');
  
==============================
208 at  Tue Oct 12 2021 13:26:21 GMT+0100 (GMT+01:00)
==============================
