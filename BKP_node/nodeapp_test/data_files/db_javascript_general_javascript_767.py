==============================
 combine two arrays javascript  
==============================
let arr1 = [0, 1, 2]; let arr2 = [3, 5, 7]; let primes = arr1.concat(arr2);  // > [0, 1, 2, 3, 5, 7]
//for ES5 var array1 = ["Rahul", "Sachin"]; var array2 = ["Sehwag", "Kohli"];  var output = array1.concat(array2); console.log(output);  //for ES6, we use spread operators to concat arrays  var array1 = ["Dravid", "Tendulkar"]; var array2 = ["Virendra", "Virat"];  var output = [...array1, ...array2]; console.log(output); 
// ES5 version use Array.concat: let array1 = ["a", "b"] let array2 = ["1", "2"] let combinedArray = array1.concat(array2); // combinedArray == ["a", "b", "1", "2"]  // ES6 version use destructuring: let array1 = ["a", "b"] let array2 = ["1", "2"] let combinedArray = [...array1, ...array2] // combinedArray == ["a", "b", "1", "2"]
const array1 = ["Vijendra","Singh"]; const array2 = ["Singh", "Shakya"]; const array3 = [...array1, ...array2];
//ES6 const array3 = [...array1, ...array2];
var array1 = ["Vijendra", "Singh"]; var array2 = ["Singh", "Shakya"];  console.log(array1.concat(array2));
  
==============================
767 at  Tue Oct 12 2021 13:27:21 GMT+0100 (GMT+01:00)
==============================
