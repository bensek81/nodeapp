==============================
 or in js  
==============================
o1 = true  || true       // t || t returns true o2 = false || true       // f || t returns true o3 = true  || false      // t || f returns true o4 = false || (3 == 4)   // f || f returns false o5 = 'Cat' || 'Dog'      // t || t returns "Cat" o6 = false || 'Cat'      // f || t returns "Cat" o7 = 'Cat' || false      // t || f returns "Cat" o8 = ''    || false      // f || f returns false o9 = false || ''         // f || f returns "" o10 = false || varObject // f || object returns varObject 
// The Or operator in Javascript is 2 vertical lines = ||  //Example var firstnumber = 10; var secondnumber = 20;  //The Or operator in action if(firstnumber > 20 || secondnumber< 10) { }
>= // greater than or equal  <= // less than or equal > // greater than < // less than == // equals === // strictly equals != // not equals !== // stricly not equals
if (x === 5 || x === 8)   console.log("x is eaqual to 5 OR 8")
//AND Operator expressed as &&  const x = 7; const y = 4;  (x == 7 && y == 5); // false (x == 3 && y == 4); // false (x == 7 && y == 4); // true  if (condition == value && condition == otherValue) {   return something; }
//The OR operator in Javascript is 2 verticals lines: ||  var a = true; var b = false;  if(a || b) { 	//one of them is true, code inside this block will be executed }
  
==============================
3814 at  Tue Oct 12 2021 13:32:38 GMT+0100 (GMT+01:00)
==============================
