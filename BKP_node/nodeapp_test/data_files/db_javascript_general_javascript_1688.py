==============================
 how to get last element of array  
==============================
var colors = ["red","blue","green"]; var green = colors[colors.length - 1];//get last item in the array
var foods = ["kiwi","apple","banana"]; var banana = foods[foods.length - 1]; // Getting last element
 return array[array.length - 1];
// Method - 1 ([] operator) const arr = [5, 3, 2, 7, 8]; const last = arr[arr.length - 1]; console.log(last); /*     Output: 8 */  // Method - 2 (Destructuring Assignment) const arr = [5, 3, 2, 7, 8];  const [last] = arr.slice(-1); console.log(last); /*     Output: 8 */  // Method - 3 (Array.prototype.pop()) const arr = [5, 3, 2, 7, 8];  const last = arr.slice(-1).pop(); console.log(last); /*     Output: 8 */  // Method - 4 (Underscore/Lodash Library) const _ = require("underscore");  const arr = [5, 3, 2, 7, 8]; const last = _.last(arr); console.log(last); /*     Output: 8 */
var numbers = ["one", "two", "three"]; var lastnumber = numbers[numbers.length - 1]; console.log(lastnumber);
const lastItem = colors[colors.length - 1] 
  
==============================
1688 at  Tue Oct 12 2021 13:28:59 GMT+0100 (GMT+01:00)
==============================
