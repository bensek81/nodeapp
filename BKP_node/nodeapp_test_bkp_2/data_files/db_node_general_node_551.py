==============================
 frameworks  nodejs  node js module require multiple functions from one node  
==============================
//In module
exports.method = function() {};
exports.otherMethod = function() {};
// OR:
module.exports = {
    method: function() {},
    otherMethod: function() {},
};

//In file that import functions from modules
const myModule = require('./myModule.js');

const method = myModule.method;
const otherMethod = myModule.otherMethod;
// OR:
const {method, otherMethod} = require('./myModule.js');
module.exports = function(firstParam) { console.log("You did it"); },
module.exports = function(secondParam) { console.log("Yes you did it"); }, 
// This may contain more functions  
==============================
551 at  Thu Oct 14 2021 20:41:13 GMT+0100 (GMT+01:00)
==============================
