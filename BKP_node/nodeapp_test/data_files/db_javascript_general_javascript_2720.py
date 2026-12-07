==============================
 javascript transpose array  
==============================
array[0].map((_, colIndex) => array.map(row => row[colIndex]));
transpose = m => m[0].map((x,i) => m.map(x => x[i]))
class Solution {     solve(matrix) {         let arr=[];         for(let i=0;i<matrix.length;i++){             arr.push([])             for(let j=0;j<matrix.length;j++){                 arr[i].push(matrix[j][i])             }         }         return arr     } }
  
==============================
2720 at  Tue Oct 12 2021 13:30:45 GMT+0100 (GMT+01:00)
==============================
