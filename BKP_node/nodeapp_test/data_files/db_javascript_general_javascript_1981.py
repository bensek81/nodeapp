==============================
 integer check in javascript  
==============================
Number.isInteger(value)  //returns a Boolean
var a=Number.isInteger(5); //True var b= Number.isInteger(01); //True var c=Number.isInteger("10"); //False  console.log(a,b,c);  //true true false
// The Number.isInteger() checks to see if the passed value is an integer // Returns true or false  Number.isInteger(2); //True Number.isInteger(90); //True Number.isInteger("37"); //False Number.isInteger(false); //false
Number.isInteger(123) //true Number.isInteger(-123) //true Number.isInteger(5-2) //true Number.isInteger(0) //true Number.isInteger(0.5) //false Number.isInteger('123') //false Number.isInteger(false) //false Number.isInteger(Infinity) //false Number.isInteger(-Infinity) //false Number.isInteger(0 / 0) //false
  
==============================
1981 at  Tue Oct 12 2021 13:29:29 GMT+0100 (GMT+01:00)
==============================
