==============================
 create an array from 1 to n javascript  
==============================
Array.from(Array(10).keys()) //=> [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]  [...Array(10).keys()] //=> [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]  Array.from({length: 10}, (_, i) => i + 1) //=> [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
function range(start, end) {   return Array(end - start + 1).fill().map((_, idx) => start + idx) } var result = range(9, 18); // [9, 10, 11, 12, 13, 14, 15, 16, 17, 18] console.log(result);
for (i of range(1, 5)) {     console.log(i); } /* Output  * 1 2 3 4 5 */  [...range(1, 5)] // [1, 2, 3, 4, 5] 
// Javascript create array from 1 to n   [...Array(n+1).keys()].slice(1)  // E.g. for n = 10: // [...Array(11).keys()].slice(1) // => [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  
==============================
856 at  Tue Oct 12 2021 13:27:31 GMT+0100 (GMT+01:00)
==============================
