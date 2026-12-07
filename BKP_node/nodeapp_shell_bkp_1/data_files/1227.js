1227

Mon Oct 04 2021 19:26:27 GMT+0100 (GMT+01:00)

  code-examples  javascript  javascript transpose array  ?

array[0].map((_, colIndex) => array.map(row => row[colIndex]));
transpose = m => m[0].map((x, i) => m.map(x => x[i]))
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

