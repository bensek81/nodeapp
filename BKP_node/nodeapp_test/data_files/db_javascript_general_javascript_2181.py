==============================
 javascript convert string to number  
==============================
let string = "1"; let num = parseInt(string); //num will equal 1 as a int
var myInt = parseInt("10.256"); //10  var myFloat = parseFloat("10.256"); //10.256
// Method - 1 ### parseInt() ### var text = "42px"; var integer = parseInt(text, 10); // returns 42  // Method - 2 ### parseFloat() ### var text = "3.14someRandomStuff"; var pointNum = parseFloat(text); // returns 3.14  // Method - 3 ### Number() ### Number("123"); // returns 123 Number("12.3"); // returns 12.3 Number("3.14someRandomStuff"); // returns NaN Number("42px"); // returns NaN
const numberInString = "20";  console.log(typeof(numberInString)) // typeof is string this is string in double quote " " const numInNum = parseInt(numberInString) // now numberInStrings variable converted in an Integer due to parseInt console.log(typeof(numInNum)) // this tell us the type of numInNum which is now a number
var myInt = parseInt("10.256"); //10 var myFloat = parseFloat("10.256"); //10.256
let int = "16"; int = +int;  console.log(int); // Output: 16 console.log(typeof int); Output: "number" 
  
==============================
2181 at  Tue Oct 12 2021 13:29:49 GMT+0100 (GMT+01:00)
==============================
