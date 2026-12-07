==============================
 javascript split array into chunks  
==============================
const chunk = (arr, size) => arr.reduce((acc, e, i) => (i % size ? acc[acc.length - 1].push(e) : acc.push([e]), acc), []);  // Examples chunk([1, 2, 3, 4, 5, 6, 7, 8], 3);     // [[1, 2, 3], [4, 5, 6], [7, 8]] chunk([1, 2, 3, 4, 5, 6, 7, 8], 4);     // [[1, 2, 3, 4], [5, 6, 7, 8]]
function splitArrayIntoChunksOfLen(arr, len) {    var chunks = [], i = 0, n = arr.length;    while (i < n) {      chunks.push(arr.slice(i, i += len));    }    return chunks;  }  var alphabet=['a','b','c','d','e','f'];  var alphabetPairs=splitArrayIntoChunksOfLen(alphabet,2); //split into chunks of two
let input = [1,2,3,4,5,6,7,8,9]; let chunked = [] let size = 2;  for (let i = 0;  i < input.length; i += size) {   chunked.push(input.slice(i, i + size)) } console.log(chunked)
Array.prototype.chunk = function(n) {   if (!this.length) {     return [];   }   return [this.slice(0, n)].concat(this.slice(n).chunk(n)); }; console.log([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].chunk(5));
Array.prototype.chunk = function(size) {     let result = [];          while(this.length) {         result.push(this.splice(0, size));     }              return result; }  const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9]; console.log(arr.chunk(2));
  
==============================
2667 at  Tue Oct 12 2021 13:30:40 GMT+0100 (GMT+01:00)
==============================
