==============================
 frameworks  nodejs  how to export module in node js  
==============================
function foo() {}
function bar() {}

// To export above functions:
module.exports = foo;
module.exports = bar;

// And in the file you want to use these functions,
// import them like this:
const foo = require('./module/path');
const bar = require('./module/path');

module.exports ={
 //functions
}  
==============================
255 at  Thu Oct 14 2021 20:40:28 GMT+0100 (GMT+01:00)
==============================
