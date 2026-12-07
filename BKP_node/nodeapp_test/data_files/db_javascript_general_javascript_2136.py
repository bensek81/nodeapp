==============================
 javascript check if number  
==============================
//Updated dec 2020 // The first 2 Variations return a Boolean // They just work the opposite way around  // IsInteger if (Number.isInteger(val)) { 	// It is indeed a number }  // isNaN (is not a number) if (isNaN(val)) { 	// It is not a number }  // Another option is typeof which return a string if (typeof(val) === 'number') { 	// Guess what, it's a bloody number! }
// The first 2 Variations return a Boolean // They just work the opposite way around  // IsInteger if (Number.isInteger(val)) { 	// It is indeed a number }  // isNaN (is not a number) if (isNaN(val)) { 	// It is not a number }  // Another option is typeof which return a string if (typeof(val) === 'number') { 	// Guess what, it's a bloody number! }
if (typeof myVar === 'string'){      //I am indeed a string  }
Number.isInteger(value)
// The Number.isInteger() checks to see if the passed value is an integer // Returns true or false  Number.isInteger(2); //True Number.isInteger(90); //True Number.isInteger("37"); //False Number.isInteger(false); //false
function isNumber(n) { return /^-?[\d.]+(?:e-?\d+)?$/.test(n); }   ------------------------  isNumber('123'); // true   isNumber('123abc'); // false   isNumber(5); // true   isNumber('q345'); // false isNumber(null); // false isNumber(undefined); // false isNumber(false); // false isNumber('   '); // false
  
==============================
2136 at  Tue Oct 12 2021 13:29:44 GMT+0100 (GMT+01:00)
==============================
