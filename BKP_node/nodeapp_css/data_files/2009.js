2009

Mon Oct 04 2021 19:28:18 GMT+0100 (GMT+01:00)

  code-examples  javascript  transpose an array in javascript  ?

array[0].map((_, colIndex) => array.map(row => row[colIndex]));
class Solution {
    solve(matrix) {
        let arr = [];
        for (let i = 0; i < matrix.length; i++) {
            arr.push([]) for (let j = 0; j < matrix.length; j++) {
                arr[i].push(matrix[j][i])
            }
        }
        return arr
    }
}

