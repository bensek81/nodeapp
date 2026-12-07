1373

Mon Oct 04 2021 19:26:55 GMT+0100 (GMT+01:00)

  code-examples  javascript  js copy 2d array  ?

let matrix = [
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
] // copies just values, not references! function getCopyOfMatrix(mat) {   return mat.map(row => row.map(col => col)) }  let copyOfMatrix = getCopyOfMatrix(matrix); 
let matrix = [
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
] // copies just values, not references! function getCopyOfMatrix(mat) {   return JSON.parse(JSON.stringify(mat)) }  let copyOfMatrix = getCopyOfMatrix(matrix);

