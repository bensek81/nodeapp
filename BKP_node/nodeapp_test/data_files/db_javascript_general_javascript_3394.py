==============================
 js throw error  
==============================
throw new Error('Whoops!')
FactoryController.prototype.create = function (callback) {     //The throw is working, and the exception is returned.     throw new Error('An error occurred'); //outside callback      try {         this.check(function (check_result) {             callback(check_result);         });     } catch (ex) {         throw new Error(ex.toString());     } }  FactoryController.prototype.create = function (callback) {     try {         this.check(function (check_result) {             //The throw is not working on this case to return the exception to the caller(parent)             throw new Error('An error occurred'); //inside callback          });     } catch (ex) {         throw new Error(ex.toString());     } }
try {   throw new Error('Whoops!') } catch (e) {   console.error(e.name + ': ' + e.message) } 
  if (..condition..) {     throw 'Error message';   }
throw new Exception("Error here");
var someNumber = 1; try {   someNumber.replace("-",""); //You can't replace a int } catch(err) {  console.log(err); }
  
==============================
3394 at  Tue Oct 12 2021 13:31:52 GMT+0100 (GMT+01:00)
==============================
