==============================
 node js try catch  
==============================
try {   nonExistentFunction(); } catch (error) {   console.error(error);   // expected output: ReferenceError: nonExistentFunction is not defined   // Note - error messages will vary depending on browser }
var someNumber = 1; try {   someNumber.replace("-",""); //You can't replace a int } catch(err) {  console.log(err); }
  
==============================
3682 at  Tue Oct 12 2021 13:32:25 GMT+0100 (GMT+01:00)
==============================
