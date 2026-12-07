==============================
 transpose an array in javascript  
==============================
array[0].map((_, colIndex) => array.map(row => row[colIndex]));
class Solution {     solve(matrix) {         let arr=[];         for(let i=0;i<matrix.length;i++){             arr.push([])             for(let j=0;j<matrix.length;j++){                 arr[i].push(matrix[j][i])             }         }         return arr     } }
  
==============================
4559 at  Tue Oct 12 2021 13:33:52 GMT+0100 (GMT+01:00)
==============================
