==============================
 javascript check if string is number  
==============================
// native returns true if the variable does NOT contain a valid number isNaN(num)  // can be wrapped for making simple and readable function isNumeric(num){   return !isNaN(num) }  isNumeric(123)         // true isNumeric('123')       // true isNumeric('1e10000')   // true (This translates to Infinity, which is a number) isNumeric('foo')       // false isNumeric('10px')      // false
if (typeof myVar === 'string'){      //I am indeed a string  }
isNaN(num)         // returns true if the variable does NOT contain a valid number  isNaN(123)         // false isNaN('123')       // false isNaN('1e10000')   // false (This translates to Infinity, which is a number) isNaN('foo')       // true isNaN('10px')      // true
function isNumeric(num){    return !isNaN(num)  }  isNumeric("23.33"); //true, checking if string is a number. 
function isInt(str) {   return !isNaN(str) && Number.isInteger(parseFloat(str)); }
const value = 2 isNaN(value) //false isNaN('test') //true isNaN({}) //true isNaN(1.2) //false
  
==============================
2142 at  Tue Oct 12 2021 13:29:45 GMT+0100 (GMT+01:00)
==============================
