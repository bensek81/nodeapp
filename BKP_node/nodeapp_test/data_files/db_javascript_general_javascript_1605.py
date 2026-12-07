==============================
 how to convert string to int js  
==============================
let string = "1"; let num = parseInt(string); //num will equal 1 as a int
var myInt = parseInt("10.256"); //10  var myFloat = parseFloat("10.256"); //10.256
// Method - 1 ### parseInt() ### var text = "42px"; var integer = parseInt(text, 10); // returns 42  // Method - 2 ### parseFloat() ### var text = "3.14someRandomStuff"; var pointNum = parseFloat(text); // returns 3.14  // Method - 3 ### Number() ### Number("123"); // returns 123 Number("12.3"); // returns 12.3 Number("3.14someRandomStuff"); // returns NaN Number("42px"); // returns NaN
var myString = "869.99" var myFloat = parseFloat(myString) var myInt = parseInt(myString)
//It accepts two arguments.  //The first argument is the string to convert.  //The second argument is called the radix. This is the base number used in mathematical systems. For our use, it should always be 10.   var text = '42px'; var integer = parseInt(text, 10);   // returns 42
var text = '42px'; var integer = parseInt(text, 10); // returns 42 let myNumber = Number("5.25"); //5.25
  
==============================
1605 at  Tue Oct 12 2021 13:28:51 GMT+0100 (GMT+01:00)
==============================
