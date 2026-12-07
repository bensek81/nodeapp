==============================
 javascript try catch finally  
==============================
try {   // Try to run this code  } catch(err) {   // if any error, Code throws the error } finally {   // Always run this code regardless of error or not   //this block is optional }
try {   nonExistentFunction(); } catch (error) {   console.error(error);   // expected output: ReferenceError: nonExistentFunction is not defined   // Note - error messages will vary depending on browser }
var someNumber = 1; try {   someNumber.replace("-",""); //You can't replace a int } catch(err) {  console.log(err); }
try {   // code may cause error } catch(error){   // code to handle error }
"The try...catch statement marks a block of statements to try and specifies" "a response should an exception be thrown."  try {   nonExistentFunction(); } catch (error) {   console.error(error);   // expected output: ReferenceError: nonExistentFunction is not defined   // Note - error messages will vary depending on browser } 
try { // Try to run this code   alert( 'try' );    if (confirm('Make an error?')) BAD_CODE(); } catch (e) { // Code throws error   alert( 'catch' ); } finally { // Always run this code regardless of error or not   alert( 'finally' ); }
  
==============================
2725 at  Tue Oct 12 2021 13:30:45 GMT+0100 (GMT+01:00)
==============================
