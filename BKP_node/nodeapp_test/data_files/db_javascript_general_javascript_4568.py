==============================
 try catch in javascript  
==============================
try {   // Try to run this code  } catch(err) {   // if any error, Code throws the error } finally {   // Always run this code regardless of error or not   //this block is optional }
var someNumber = 1; try {   someNumber.replace("-",""); //You can't replace a int } catch(err) {  console.log(err); }
//Catch is the method used when your promise has been rejected. //It is executed immediately after a promise's reject method is called. //Here&rsquo;s the syntax:   myPromise.catch(error => {   // do something with the error. });  //error is the argument passed in to the reject method. 
try {   // code may cause error } catch(error){   // code to handle error }
try {   // Try to run this code  } catch(err) {   // if any error, Code throws the error } finally {    }
"The try...catch statement marks a block of statements to try and specifies" "a response should an exception be thrown."  try {   nonExistentFunction(); } catch (error) {   console.error(error);   // expected output: ReferenceError: nonExistentFunction is not defined   // Note - error messages will vary depending on browser } 
  
==============================
4568 at  Tue Oct 12 2021 13:33:53 GMT+0100 (GMT+01:00)
==============================
