==============================
 removing duplicates in array javascript  
==============================
const names = ['John', 'Paul', 'George', 'Ringo', 'John'];  let unique = [...new Set(names)]; console.log(unique); // 'John', 'Paul', 'George', 'Ringo'
let arr = [1,2,3,1,1,1,4,5]      let filtered = arr.filter((item,index) => arr.indexOf(item) === index)       console.log(filtered) // [1,2,3,4,5]
unique = [...new Set(arr)];   // where arr contains duplicate elements
uniqueArray = a.filter(function(item, pos) {     return a.indexOf(item) == pos;  }) 
const numbers = [1 , 21, 21, 34 ,12 ,34 ,12]; const removeRepeatNumbers = array => [... new Set(array)] removeRepeatNumbers(numbers) // [ 1, 21, 34, 12 ]
let chars = ['A', 'B', 'A', 'C', 'B']; let uniqueChars = [...new Set(chars)];  console.log(uniqueChars); 
  
==============================
4256 at  Tue Oct 12 2021 13:33:22 GMT+0100 (GMT+01:00)
==============================
